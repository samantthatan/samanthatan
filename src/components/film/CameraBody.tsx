/**
 * The camera, drawn.
 *
 * A back-of-body view in the shape of the X-T30: silver top plate, black body,
 * three dials, thumb rest, and a big LCD on the left. Drawn rather than
 * photographed because the screen has to be a known rectangle — the slideshow
 * is positioned against it in percentages, so it stays registered at any size.
 *
 * The screen itself is deliberately *not* drawn here; `SCREEN` below is the
 * hole it leaves, and the slideshow sits over it.
 */

/** The LCD's position as a share of the SVG box, for the overlay to match. */
export const SCREEN = { left: 8.8, top: 22.3, width: 62.4, height: 64.2 };

export default function CameraBody({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 620" aria-hidden focusable="false" className={className}>
      <defs>
        <linearGradient id="cam-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d8dade" />
          <stop offset="55%" stopColor="#a8acb2" />
          <stop offset="100%" stopColor="#8b9096" />
        </linearGradient>
        <linearGradient id="cam-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a3d42" />
          <stop offset="45%" stopColor="#26282c" />
          <stop offset="100%" stopColor="#1a1c1f" />
        </linearGradient>
        <linearGradient id="cam-dial" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cfd2d6" />
          <stop offset="100%" stopColor="#8f949a" />
        </linearGradient>
      </defs>

      {/* viewfinder hump */}
      <rect x="430" y="34" width="150" height="46" rx="8" fill="url(#cam-top)" />
      <rect x="452" y="44" width="106" height="22" rx="4" fill="#2b2e33" />

      {/* top plate */}
      <rect x="62" y="72" width="876" height="52" rx="12" fill="url(#cam-top)" />

      {/* dials on the top plate */}
      {[
        { cx: 214, r: 26 },
        { cx: 712, r: 30 },
        { cx: 812, r: 24 },
      ].map((d) => (
        <g key={d.cx}>
          <circle cx={d.cx} cy="74" r={d.r} fill="url(#cam-dial)" />
          <circle cx={d.cx} cy="74" r={d.r - 6} fill="none" stroke="#6f747a" strokeWidth="1.5" />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return (
              <line
                key={i}
                x1={d.cx + Math.cos(a) * (d.r - 4)}
                y1={74 + Math.sin(a) * (d.r - 4)}
                x2={d.cx + Math.cos(a) * d.r}
                y2={74 + Math.sin(a) * d.r}
                stroke="#71767c"
                strokeWidth="2"
              />
            );
          })}
        </g>
      ))}

      {/* body */}
      <rect x="62" y="112" width="876" height="450" rx="20" fill="url(#cam-body)" />
      {/* thumb rest */}
      <rect x="884" y="150" width="48" height="150" rx="12" fill="#303338" />
      {/* strap lugs */}
      <rect x="44" y="130" width="26" height="34" rx="6" fill="#8b9096" />
      <rect x="930" y="130" width="26" height="34" rx="6" fill="#8b9096" />

      {/* screen recess — the slideshow sits in this hole */}
      <rect x="88" y="138" width="624" height="398" rx="8" fill="#0b0c0d" />

      {/* right-hand controls */}
      <circle cx="812" cy="344" r="44" fill="#2e3136" />
      <circle cx="812" cy="344" r="17" fill="#212327" stroke="#3d4147" strokeWidth="2" />
      <rect x="744" y="166" width="48" height="22" rx="6" fill="#2e3136" />
      <text
        x="768"
        y="182"
        fontSize="13"
        fill="#b8bdc3"
        fontFamily="ui-monospace, monospace"
        textAnchor="middle"
      >
        Q
      </text>
      <rect x="744" y="200" width="32" height="15" rx="5" fill="#2e3136" />
      <rect x="744" y="226" width="32" height="15" rx="5" fill="#2e3136" />
      {[
        { x: 754, y: 450 },
        { x: 818, y: 450 },
      ].map((b) => (
        <rect key={b.x} x={b.x} y={b.y} width="42" height="19" rx="6" fill="#2e3136" />
      ))}

      {/* wordmark */}
      <text
        x="812"
        y="516"
        fontSize="13"
        letterSpacing="2"
        fill="#7d8288"
        fontFamily="ui-monospace, monospace"
        textAnchor="middle"
      >
        X-T30 III
      </text>
    </svg>
  );
}
