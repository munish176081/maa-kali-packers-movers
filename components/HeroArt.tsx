export default function HeroArt() {
  return (
    <svg viewBox="0 0 560 440" className="hero-svg" role="img" aria-label="Moving truck delivering boxes to a new home">
    <circle cx="280" cy="210" r="196" fill="#f5b82e" opacity="0.10"/>
    <circle cx="280" cy="210" r="146" fill="#f5b82e" opacity="0.10"/>
    <circle className="sun" cx="446" cy="84" r="36" fill="#f5b82e"/>
    <g className="cloud c1" fill="#ffffff" opacity="0.18"><ellipse cx="120" cy="72" rx="48" ry="14"/><ellipse cx="150" cy="58" rx="28" ry="14"/></g>
    <g className="cloud c2" fill="#ffffff" opacity="0.14"><ellipse cx="320" cy="132" rx="40" ry="11"/><ellipse cx="342" cy="121" rx="22" ry="11"/></g>
    <g fill="#3a0509" opacity="0.6"><rect x="18" y="300" width="52" height="72"/><rect x="76" y="268" width="46" height="104"/><rect x="436" y="288" width="54" height="84"/><rect x="496" y="316" width="52" height="56"/></g>
    <g fill="#f5b82e" className="lights"><rect x="30" y="314" width="7" height="9"/><rect x="48" y="334" width="7" height="9"/><rect x="88" y="284" width="7" height="9"/><rect x="104" y="310" width="7" height="9"/><rect x="450" y="304" width="7" height="9"/><rect x="470" y="326" width="7" height="9"/><rect x="512" y="332" width="7" height="9"/></g>
    <rect x="0" y="372" width="560" height="68" fill="#2a0508"/>
    <line className="road-dash" x1="0" y1="406" x2="560" y2="406" stroke="#f5b82e"/>
    <g className="speed" stroke="#ffffff" opacity="0.4"><line x1="30" y1="290" x2="80" y2="290"/><line x1="10" y1="316" x2="70" y2="316"/><line x1="36" y1="342" x2="84" y2="342"/></g>
    <g className="float1"><rect x="58" y="130" width="62" height="52" rx="4" fill="#d9a35b"/><rect x="80" y="130" width="18" height="52" fill="#f0c98a"/></g>
    <g className="float2"><rect x="478" y="176" width="52" height="44" rx="4" fill="#d9a35b"/><rect x="496" y="176" width="16" height="44" fill="#f0c98a"/></g>
    <g className="float3"><rect x="150" y="168" width="40" height="34" rx="3" fill="#d9a35b"/><rect x="162" y="168" width="14" height="34" fill="#f0c98a"/></g>
    <g className="truck">
    <rect x="100" y="236" width="240" height="122" rx="10" fill="#fff7ea"/>
    <rect x="100" y="322" width="240" height="16" fill="#f5b82e"/>
    <text x="220" y="288" className="t1" fill="#7a0c12">MAA KALI</text>
    <text x="220" y="310" className="t2" fill="#7a0c12">PACKERS &amp; MOVERS</text>
    <text x="220" y="334" className="t3" fill="#4d070b">CALL 9582780672</text>
    <path d="M340 262 H396 Q410 262 420 276 L444 312 Q448 318 448 326 V358 H340 Z" fill="#a3121a"/>
    <path d="M356 276 H394 Q402 276 408 284 L424 310 H356 Z" fill="#bfe6ff" opacity="0.92"/>
    <rect x="440" y="334" width="8" height="12" rx="2" fill="#f5b82e"/>
    <rect x="336" y="350" width="116" height="10" rx="4" fill="#2a0508"/>
    <g className="wheel"><circle cx="160" cy="362" r="25" fill="#1d1a1a"/><circle cx="160" cy="362" r="11" fill="#cccccc"/><line className="spoke" x1="160" y1="352" x2="160" y2="372"/><line className="spoke" x1="150" y1="362" x2="170" y2="362"/></g>
    <g className="wheel"><circle cx="240" cy="362" r="25" fill="#1d1a1a"/><circle cx="240" cy="362" r="11" fill="#cccccc"/><line className="spoke" x1="240" y1="352" x2="240" y2="372"/><line className="spoke" x1="230" y1="362" x2="250" y2="362"/></g>
    <g className="wheel"><circle cx="400" cy="362" r="25" fill="#1d1a1a"/><circle cx="400" cy="362" r="11" fill="#cccccc"/><line className="spoke" x1="400" y1="352" x2="400" y2="372"/><line className="spoke" x1="390" y1="362" x2="410" y2="362"/></g>
    </g>
    <g transform="translate(512 362)"><g className="pin"><path d="M0 0 C-14 -18 -20 -28 -20 -38 A20 20 0 1 1 20 -38 C20 -28 14 -18 0 0 Z" fill="#f5b82e"/><circle cx="0" cy="-38" r="7" fill="#7a0c12"/></g></g>
    </svg>
  );
}
