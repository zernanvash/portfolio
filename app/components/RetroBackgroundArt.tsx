/**
 * Full-viewport atmospheric 8-bit pixel-art background scene:
 * Twinkling pixel starfield, pixel crescent moon, distant stepped mainframe mountains,
 * and a retro horizon perspective grid — kept subtle so foreground text stays razor-sharp.
 */
export function RetroBackgroundArt() {
  const stars = [
    { x: 6, y: 10, s: 2, delay: '0s', amber: true },
    { x: 14, y: 22, s: 2, delay: '0.8s', amber: false },
    { x: 23, y: 8, s: 3, delay: '1.4s', amber: false },
    { x: 32, y: 18, s: 2, delay: '0.3s', amber: true },
    { x: 44, y: 12, s: 2, delay: '2.1s', amber: false },
    { x: 55, y: 7, s: 3, delay: '1.1s', amber: true },
    { x: 67, y: 16, s: 2, delay: '0.5s', amber: false },
    { x: 76, y: 9, s: 2, delay: '1.9s', amber: false },
    { x: 88, y: 19, s: 3, delay: '0.2s', amber: true },
    { x: 93, y: 11, s: 2, delay: '1.6s', amber: false },
    { x: 19, y: 34, s: 2, delay: '1.2s', amber: false },
    { x: 81, y: 30, s: 2, delay: '0.7s', amber: true },
  ];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Subtle top ambient tone */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 45% at 50% 0%, rgba(255, 176, 0, 0.06) 0%, transparent 70%)',
        }}
      />

      {/* Twinkling Pixel Stars */}
      {stars.map((st, idx) => (
        <span
          key={idx}
          className={idx % 2 === 0 ? 'anim-twinkle absolute' : 'anim-twinkle-slow absolute'}
          style={{
            left: `${st.x}%`,
            top: `${st.y}%`,
            width: `${st.s}px`,
            height: `${st.s}px`,
            backgroundColor: st.amber ? '#FFB000' : '#F3EAD8',
            animationDelay: st.delay,
          }}
        />
      ))}

      {/* Pixel Moon + Retro Satellite top-right */}
      <svg
        viewBox="0 0 32 32"
        shapeRendering="crispEdges"
        className="absolute right-[7%] top-[9%] h-20 w-20 opacity-20 sm:h-28 sm:w-28"
      >
        <rect x="12" y="4" width="8" height="2" fill="#FFB000" />
        <rect x="8" y="6" width="14" height="2" fill="#FFB000" />
        <rect x="6" y="8" width="10" height="2" fill="#FFB000" />
        <rect x="6" y="10" width="8" height="2" fill="#FFB000" />
        <rect x="4" y="12" width="8" height="8" fill="#FFB000" />
        <rect x="6" y="20" width="8" height="2" fill="#FFB000" />
        <rect x="6" y="22" width="10" height="2" fill="#FFB000" />
        <rect x="8" y="24" width="14" height="2" fill="#FFB000" />
        <rect x="12" y="26" width="8" height="2" fill="#FFB000" />
        {/* Pixel craters */}
        <rect x="8" y="14" width="2" height="2" fill="#100F0C" />
        <rect x="10" y="18" width="2" height="2" fill="#100F0C" />
      </svg>

      {/* Bottom 8-Bit Stepped Mountain + Mainframe Skyline Silhouette */}
      <svg
        viewBox="0 0 320 90"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        className="absolute bottom-0 left-0 h-44 w-full opacity-[0.18] sm:h-60"
      >
        {/* Distant pixel mountain ridge */}
        <polygon
          fill="#2A261D"
          points="0,90 0,66 16,66 16,58 28,58 28,48 44,48 44,56 60,56 60,64 78,64 78,44 92,44 92,34 108,34 108,44 124,44 124,58 148,58 148,46 166,46 166,38 184,38 184,50 202,50 202,62 224,62 224,40 242,40 242,30 258,30 258,42 276,42 276,56 296,56 296,64 320,64 320,90"
        />

        {/* Foreground pixel mainframe towers & campus skyline */}
        <rect x="12" y="64" width="14" height="26" fill="#181611" />
        <rect x="15" y="68" width="2" height="2" fill="#FFB000" />
        <rect x="20" y="68" width="2" height="2" fill="#FFB000" />
        <rect x="15" y="74" width="2" height="2" fill="#F3EAD8" />

        <rect x="52" y="54" width="18" height="36" fill="#181611" />
        <rect x="56" y="58" width="2" height="2" fill="#FFB000" />
        <rect x="62" y="58" width="2" height="2" fill="#F3EAD8" />
        <rect x="56" y="64" width="2" height="2" fill="#F3EAD8" />
        <rect x="62" y="70" width="2" height="2" fill="#FFB000" />

        <rect x="248" y="52" width="20" height="38" fill="#181611" />
        <rect x="252" y="56" width="3" height="2" fill="#FFB000" />
        <rect x="260" y="56" width="3" height="2" fill="#F3EAD8" />
        <rect x="252" y="62" width="3" height="2" fill="#F3EAD8" />
        <rect x="260" y="68" width="3" height="2" fill="#FFB000" />

        <rect x="282" y="62" width="16" height="28" fill="#181611" />
        <rect x="286" y="66" width="2" height="2" fill="#FFB000" />
        <rect x="291" y="72" width="2" height="2" fill="#F3EAD8" />

        {/* Subtle horizon line */}
        <rect x="0" y="88" width="320" height="2" fill="#FFB000" opacity="0.45" />
      </svg>
    </div>
  );
}
