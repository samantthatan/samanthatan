/**
 * The lens element. Renders the current photo as if it were sitting behind glass:
 * cover-fit inside the circular element, barrel-distorted a touch, vignetted,
 * grained, with a chromatic fringe toward the rim — then a two-blade shutter
 * wipe driven by `uShutter` (0 = open, 1 = fully closed).
 */

export const lensVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const lensFragmentShader = /* glsl */ `
  precision highp float;

  uniform sampler2D uTex;
  uniform float uTexAspect;   // texture width / height
  uniform float uShutter;     // 0 open .. 1 closed
  uniform float uTime;
  uniform float uGrain;
  uniform float uVignette;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  // Crop the photo to fill the square element instead of letterboxing it.
  vec2 coverUv(vec2 uv, float texAspect) {
    vec2 c = uv - 0.5;
    if (texAspect < 1.0) {
      c.y *= texAspect;
    } else {
      c.x /= texAspect;
    }
    return c + 0.5;
  }

  void main() {
    vec2 centred = vUv - 0.5;
    float r = length(centred) * 2.0;

    // Outside the glass: nothing.
    if (r > 1.0) discard;

    // Gentle barrel distortion so the image sits *inside* an optic.
    vec2 warped = centred * (1.0 - 0.055 * (1.0 - r * r)) + 0.5;
    vec2 uv = coverUv(warped, uTexAspect);

    // Chromatic fringe grows toward the rim, like a cheap fast lens.
    float fringe = 0.0035 + 0.010 * pow(r, 3.0);
    vec3 col;
    col.r = texture2D(uTex, uv + centred * fringe).r;
    col.g = texture2D(uTex, uv).g;
    col.b = texture2D(uTex, uv - centred * fringe).b;

    // Film grain.
    float g = hash(vUv * 850.0 + fract(uTime) * 97.0) - 0.5;
    col += g * uGrain;

    // Vignette.
    col *= 1.0 - uVignette * smoothstep(0.35, 1.05, r);

    // Warm-ish film curve: lift the shadows, roll off the highlights.
    col = pow(clamp(col, 0.0, 1.0), vec3(0.94, 0.97, 1.04));
    col = mix(col, col * vec3(1.03, 1.0, 0.97), 0.6);

    // Two shutter blades closing from top and bottom.
    float blade = uShutter * 0.5;
    float open = step(blade, vUv.y) * step(vUv.y, 1.0 - blade);
    col *= open;

    // Specular sheen across the glass.
    float sheen = smoothstep(0.9, 0.0, abs(centred.x * 1.4 + centred.y * 0.9 - 0.22));
    col += sheen * 0.06 * (1.0 - r);

    // Feather the very edge of the element against the barrel.
    float alpha = smoothstep(1.0, 0.965, r);
    gl_FragColor = vec4(col, alpha);
  }
`;
