/**
 * Flat illustrated room. It is shown before WebGL loads, and stays
 * permanently on devices that opt out (reduced motion, low power, no WebGL).
 * The page gradient behind it still changes per section via --scene-bg.
 */
export function StaticFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 h-full w-full opacity-90"
      >
        {/* Isometric cutaway: base, floor, left wall, back wall */}
        <path d="M600 720 L1020 500 L1020 530 L600 750 L180 530 L180 500Z" fill="#8f5a32" />
        <path d="M600 720 L1020 500 L600 280 L180 500Z" fill="#e2b98a" />
        <path d="M180 500 L600 280 L600 40 L180 260Z" fill="#f3dcbf" />
        <path d="M600 280 L1020 500 L1020 260 L600 40Z" fill="#fbead3" />
        <path d="M180 260 L600 40 L1020 260 L1020 245 L600 25 L180 245Z" fill="#c98b52" />
        {/* Window on the left wall */}
        <path d="M280 300 L400 237 L400 130 L280 193Z" fill="#ffd59e" stroke="#fff" strokeWidth="8" />
        {/* Neon sign + hex lights on the back wall */}
        <path d="M660 140 L800 213 L800 170 L660 97Z" fill="#7b5cd6" />
        <text x="690" y="160" fill="#ffd6f4" fontSize="30" fontStyle="italic" transform="rotate(27 690 160)">Ronit</text>
        <g fill="#ffc93c">
          <polygon points="880,150 900,160 900,182 880,192 860,182 860,160" />
          <polygon points="920,170 940,180 940,202 920,212 900,202 900,180" />
        </g>
        {/* Desk + monitor */}
        <path d="M680 400 L860 494 L820 515 L640 421Z" fill="#c98b52" />
        <path d="M700 330 L790 377 L790 440 L700 393Z" fill="#3a2a1f" />
        <path d="M708 345 L782 383 L782 430 L708 392Z" fill="#b9a6f0" />
        {/* Chair */}
        <path d="M720 470 L770 496 L770 540 L720 514Z" fill="#ffc93c" />
        {/* Bed */}
        <path d="M260 520 L430 432 L520 478 L350 566Z" fill="#f59e4b" />
        <path d="M260 520 L350 566 L350 590 L260 544Z" fill="#c4561a" />
        {/* Rug + table */}
        <ellipse cx="620" cy="590" rx="130" ry="62" fill="#b9a6f0" />
        <ellipse cx="620" cy="575" rx="44" ry="20" fill="#c98b52" />
        {/* Shelf tiles on the left wall */}
        <g>
          <path d="M300 250 L330 234 L330 264 L300 280Z" fill="#c4561a" />
          <path d="M345 226 L375 210 L375 240 L345 256Z" fill="#0a66c2" />
          <path d="M390 202 L420 186 L420 216 L390 232Z" fill="#2b1d14" />
        </g>
      </svg>
    </div>
  );
}
