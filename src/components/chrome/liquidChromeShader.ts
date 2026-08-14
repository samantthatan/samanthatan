/**
 * Raymarched SDF liquid-chrome.
 *
 * The blob is the smooth-minimum union of N moving spheres (metaballs), so the
 * lobes genuinely merge and separate rather than just deforming. Surface shading
 * is a Fresnel-weighted mix of a procedural high-contrast PINK studio
 * environment (reflection, with per-channel offsets for chromatic aberration)
 * and a refracted transmission term — liquid pink chrome, with no HDRI file to
 * download. Tune the look in `envSample` and the tints in `variants.ts`.
 *
 * Ball centres and the pointer ripple are computed on the CPU (see
 * LiquidChromeMesh) and pushed in as uniforms each frame.
 */

/** Camera the shader builds its own rays from — independent of the R3F camera. */
export const CAM_Z = 3.2;
/** Ray spread. World units covered at the z = 0 plane is CAM_Z * FOV_SCALE. */
export const FOV_SCALE = 0.62;
/** Half-extent of the z=0 plane in world units, used to map pointer → world. */
export const WORLD_HALF_EXTENT = CAM_Z * FOV_SCALE;

export const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export interface FragmentOptions {
  /** Number of metaballs. Must match the uniform array length. */
  numBalls: number;
  /** Raymarch iteration cap. ~72 desktop, ~40 mobile. */
  maxSteps: number;
  /** Enables the 3-tap chromatic aberration on the reflection. */
  aberration: boolean;
}

export function buildFragmentShader({
  numBalls,
  maxSteps,
  aberration,
}: FragmentOptions): string {
  return /* glsl */ `
    precision highp float;

    #define NUM_BALLS ${numBalls}
    #define MAX_STEPS ${maxSteps}

    uniform float uTime;
    uniform float uAspect;
    uniform float uRipple;      // 0..1, spikes with pointer speed
    uniform float uBlend;       // smooth-min radius: how liquid the merges are
    uniform float uOpacity;
    uniform vec2  uPointer;     // -1..1, already smoothed
    uniform vec3  uTint;
    uniform vec4  uBalls[NUM_BALLS]; // xyz = centre, w = radius

    varying vec2 vUv;

    // Polynomial smooth minimum — the reason the lobes fuse like mercury.
    float smin(float a, float b, float k) {
      float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
      return mix(b, a, h) - k * h * (1.0 - h);
    }

    float sdScene(vec3 p) {
      float d = 1e5;
      for (int i = 0; i < NUM_BALLS; i++) {
        vec4 b = uBalls[i];
        d = smin(d, length(p - b.xyz) - b.w, uBlend);
      }

      // Travelling surface ripple. Amplitude is small so the field stays close
      // enough to a true distance function for the march to remain stable.
      float ripple = sin(6.0 * p.x + uTime * 2.1) * sin(5.0 * p.y - uTime * 1.6)
                   * sin(4.0 * p.z + uTime * 1.2);
      d += 0.030 * uRipple * ripple;

      // Localised bulge under the cursor: the surface reaches toward the pointer
      // independently of the metaball that chases it.
      vec2 pointerWorld = uPointer * vec2(uAspect, 1.0) * ${WORLD_HALF_EXTENT.toFixed(4)};
      float dp = length(p.xy - pointerWorld);
      d -= 0.075 * exp(-dp * dp * 1.1);

      return d;
    }

    vec3 calcNormal(vec3 p) {
      vec2 e = vec2(0.0016, 0.0);
      return normalize(vec3(
        sdScene(p + e.xyy) - sdScene(p - e.xyy),
        sdScene(p + e.yxy) - sdScene(p - e.yxy),
        sdScene(p + e.yyx) - sdScene(p - e.yyx)
      ));
    }

    /**
     * Procedural pink studio environment.
     *
     * Two things matter here, both learned from looking at it rather than
     * reasoning about it:
     *   1. the transitions must be HARD. A mirror reads as a mirror because it
     *      reflects sharp edges; a smooth gradient environment renders as matte
     *      plastic no matter how low you set the roughness.
     *   2. the environment has to be pink. Tinting a grey environment afterwards
     *      just produces dusty mauve.
     */
    vec3 envSample(vec3 d) {
      float y = clamp(d.y, -1.0, 1.0);

      // Hard horizon split: bright blush sky over a deep rose floor.
      float above = smoothstep(-0.025, 0.025, y);
      vec3 sky = mix(vec3(0.99, 0.74, 0.87), vec3(1.0, 0.96, 0.99),
                     smoothstep(0.0, 0.9, y));
      vec3 floorC = mix(vec3(0.16, 0.020, 0.075), vec3(0.62, 0.17, 0.36),
                        smoothstep(-1.0, 0.0, y));
      vec3 col = mix(floorC, sky, above);

      // Softbox array → the long white streaks that say "polished".
      float b1 = smoothstep(0.038, 0.0, abs(y - 0.44));
      float b2 = smoothstep(0.030, 0.0, abs(y - 0.17));
      float b3 = smoothstep(0.040, 0.0, abs(y + 0.32));
      col += vec3(1.0, 0.98, 0.99) * (b1 * 2.1 + b2 * 1.5 + b3 * 0.7);

      // Break up the pure horizontal banding.
      col *= 0.86 + 0.30 * smoothstep(0.95, 0.0, abs(d.x * 0.8 + d.z * 0.6));

      return col * uTint;
    }

    void main() {
      vec2 uv = (vUv - 0.5) * 2.0;
      uv.x *= uAspect;

      vec3 ro = vec3(0.0, 0.0, ${CAM_Z.toFixed(4)});
      vec3 rd = normalize(vec3(uv * ${FOV_SCALE.toFixed(4)}, -1.0));

      float t = 0.0;
      float minD = 1e5;
      bool hit = false;

      for (int i = 0; i < MAX_STEPS; i++) {
        vec3 p = ro + rd * t;
        float d = sdScene(p);
        minD = min(minD, d);
        if (d < 0.0016) { hit = true; break; }
        t += d * 0.85;      // understep: the ripple term makes d optimistic
        if (t > 7.0) break;
      }

      if (!hit) {
        // Feathered rim from the closest approach — cheap edge antialiasing and
        // a faint halo, instead of a hard aliased silhouette from discard.
        float edge = smoothstep(0.05, 0.0, minD);
        if (edge <= 0.004) discard;
        gl_FragColor = vec4(vec3(0.98, 0.76, 0.87) * edge * 0.45,
                            edge * 0.5 * uOpacity);
        return;
      }

      vec3 p = ro + rd * t;
      vec3 n = calcNormal(p);
      vec3 v = -rd;

      float fres = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 3.0);

      vec3 r = reflect(rd, n);
      ${
        aberration
          ? /* glsl */ `
      // Split the reflection per channel — drei's chromaticAberration, by hand.
      float ab = 0.018 + 0.055 * fres;
      vec3 refl = vec3(
        envSample(normalize(r + n * ab)).r,
        envSample(r).g,
        envSample(normalize(r - n * ab)).b
      );`
          : /* glsl */ `
      vec3 refl = envSample(r);`
      }

      // Transmission: what you see through the mercury, tinted.
      vec3 rr = refract(rd, n, 1.0 / 1.62);
      vec3 trans = envSample(rr);

      vec3 col = mix(trans * 0.42, refl, clamp(0.62 + 0.38 * fres, 0.0, 1.0));

      // Tight specular pop.
      vec3 L = normalize(vec3(0.35, 0.9, 0.45));
      col += vec3(1.0) * pow(max(dot(reflect(-L, n), v), 0.0), 120.0) * 1.25;

      col = col / (1.0 + col);            // Reinhard
      col = pow(col, vec3(0.4545));       // → sRGB

      gl_FragColor = vec4(col, uOpacity);
    }
  `;
}
