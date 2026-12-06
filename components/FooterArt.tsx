export default function Truck() {
  return (
    <g className="truck">
      <rect x="100" y="236" width="240" height="122" rx="10" fill="#fff7ea" />
      <rect x="100" y="322" width="240" height="16" fill="#f5b82e" />
      <text x="220" y="288" className="t1" fill="#7a0c12">MAA KALI</text>
      <text x="220" y="310" className="t2" fill="#7a0c12">PACKERS &amp; MOVERS</text>
      <text x="220" y="334" className="t3" fill="#4d070b">CALL 9582780672</text>
      <path d="M340 262 H396 Q410 262 420 276 L444 312 Q448 318 448 326 V358 H340 Z" fill="#a3121a" />
      <path d="M356 276 H394 Q402 276 408 284 L424 310 H356 Z" fill="#bfe6ff" opacity="0.92" />
      <rect x="440" y="334" width="8" height="12" rx="2" fill="#f5b82e" />
      <rect x="336" y="350" width="116" height="10" rx="4" fill="#2a0508" />
      <g className="wheel"><circle cx="160" cy="362" r="25" fill="#1d1a1a" /><circle cx="160" cy="362" r="11" fill="#cccccc" /><line className="spoke" x1="160" y1="352" x2="160" y2="372" /><line className="spoke" x1="150" y1="362" x2="170" y2="362" /></g>
      <g className="wheel"><circle cx="240" cy="362" r="25" fill="#1d1a1a" /><circle cx="240" cy="362" r="11" fill="#cccccc" /><line className="spoke" x1="240" y1="352" x2="240" y2="372" /><line className="spoke" x1="230" y1="362" x2="250" y2="362" /></g>
      <g className="wheel"><circle cx="400" cy="362" r="25" fill="#1d1a1a" /><circle cx="400" cy="362" r="11" fill="#cccccc" /><line className="spoke" x1="400" y1="352" x2="400" y2="372" /><line className="spoke" x1="390" y1="362" x2="410" y2="362" /></g>
    </g>
  );
}