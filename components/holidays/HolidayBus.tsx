/** Kuttan's red bus from the 2027 leave calendar, bags on the roof. Decorative. */
function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 206)`}>
      <circle r="29" fill="#15130f" />
      <g className="bus-wheel">
        <circle r="14" fill="#fbe7c0" />
        <path d="M-14 0H14M0-14V14" stroke="#15130f" strokeWidth="4" />
      </g>
    </g>
  );
}

export function HolidayBus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 340 240" className={className} aria-hidden="true">
      <g className="bus-body">
        <rect x="34" y="16" width="62" height="34" rx="5" fill="#2f6f73" />
        <rect x="100" y="26" width="44" height="24" rx="5" fill="#1e7a52" />
        <rect x="148" y="8" width="52" height="42" rx="5" fill="#f2a33a" />
        <rect x="20" y="46" width="196" height="6" rx="3" fill="#1d1b18" />
        <path d="M26 52H268Q300 52 308 84L326 168V204H8V72Q8 52 26 52Z" fill="#e2452f" />
        <path d="M8 158H324L326 168V186H8Z" fill="#fbe7c0" />
        {[20, 84, 148].map((x) => (
          <rect key={x} x={x} y="74" width="56" height="70" rx="9" fill="#ffe09a" />
        ))}
        <path d="M214 74H264Q280 74 285 90L299 144H214Z" fill="#ffe09a" />
        {/* Kuttan at the wheel */}
        <path d="M228 144Q230 130 248 130T270 144Z" fill="#2f6f73" />
        <circle cx="249" cy="111" r="21" fill="#b97a52" />
        <path d="M227 106Q228 84 249 84T271 106Z" fill="#efe9dc" />
        <path d="M226 102Q250 96 278 106Q282 110 278 112Q250 102 227 109Z" fill="#2f6f73" />
        <circle cx="244" cy="114" r="4" fill="#fff" />
        <circle cx="259" cy="114" r="4" fill="#fff" />
        <circle cx="245" cy="114.500" r="2.200" fill="#2a1a10" />
        <circle cx="260" cy="114.500" r="2.200" fill="#2a1a10" />
        <path d="M244 123Q251 129 258 123" stroke="#5a2418" strokeWidth="2.500" fill="none" strokeLinecap="round" />
        {/* friends in the back */}
        {[[112, "#9c6442", "#9fd3ea"], [176, "#b97a52", "#8fc26a"]].map(([x, skin, tee]) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path d="M-18 144Q-16 131 0 131T18 144Z" fill={String(tee)} />
            <circle cy="115" r="17" fill={String(skin)} />
            <path d="M-18 112Q-17 96 0 96T18 112Q0 104-18 112Z" fill="#1b1512" />
            <circle cx="-6" cy="115" r="2" fill="#1b1512" />
            <circle cx="6" cy="115" r="2" fill="#1b1512" />
            <path d="M-6 122Q0 127 6 122" stroke="#5a2418" strokeWidth="2.200" fill="none" strokeLinecap="round" />
          </g>
        ))}
        <rect x="206" y="24" width="72" height="30" rx="6" fill="#15130f" stroke="#fbe7c0" strokeWidth="2.500" />
        <text x="242" y="46" textAnchor="middle" fontSize="20" fontWeight="800" fill="#ffd43b">2027</text>
        <text x="163" y="179" lang="ml" textAnchor="middle" fontSize="18" fontWeight="800" fill="#b3311d">കുട്ടന്റെ കൂടെ</text>
        <circle cx="318" cy="168" r="8" fill="#fff6cf" />
        <rect x="306" y="194" width="28" height="11" rx="4" fill="#15130f" />
      </g>
      <Wheel x={70} />
      <Wheel x={258} />
    </svg>
  );
}
