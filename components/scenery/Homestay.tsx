/**
 * A kath-kuni homestay, the wood-and-stone houses of the Banjar valley: stone bands in the walls,
 * a wooden balcony, a slate roof under snow, warm windows and smoke from the chimney.
 * Drawn with its base centre at (0, 0); place it with `transform`.
 */
export function Homestay({ transform, smoke = true }: { transform: string; smoke?: boolean }) {
  return (
    <g transform={transform}>
      {/* window glow spills onto the snow */}
      <ellipse className="halo" cx="0" cy="-4" rx="150" ry="22" fill="#ffd43b" opacity="0.18" />
      {/* ground floor: timber with pale stone courses */}
      <rect x="-92" y="-112" width="184" height="112" fill="#6e3b22" />
      {[-96, -70, -44, -18].map((yy) => (
        <rect key={yy} x="-92" y={yy} width="184" height="9" fill="#d8ccb5" />
      ))}
      <rect x="-20" y="-62" width="40" height="62" rx="3" fill="#3b2216" />
      <rect x="-70" y="-86" width="30" height="30" fill="#ffd43b" />
      <rect x="40" y="-86" width="30" height="30" fill="#ffd43b" />
      {/* upper floor with the wraparound balcony */}
      <rect x="-104" y="-162" width="208" height="50" fill="#8c4f2c" />
      <rect x="-112" y="-122" width="224" height="8" fill="#5a2f1b" />
      {Array.from({ length: 15 }, (_, i) => (
        <rect key={i} x={-108 + i * 15.4} y="-146" width="4" height="24" fill="#5a2f1b" />
      ))}
      <rect x="-112" y="-150" width="224" height="6" fill="#5a2f1b" />
      <rect x="-56" y="-160" width="26" height="12" fill="#ffd43b" opacity="0.9" />
      <rect x="30" y="-160" width="26" height="12" fill="#ffd43b" opacity="0.9" />
      {/* chimney and smoke */}
      <rect x="44" y="-226" width="18" height="44" fill="#4b3a2e" />
      {smoke && (
        <g fill="#e6eef0">
          {[0, 1, 2].map((i) => (
            <circle key={i} className="smoke" cx="53" cy="-236" r={9 + i * 2} style={{ animationDelay: `${i * 1.6}s` }} />
          ))}
        </g>
      )}
      {/* slate roof with its snow load */}
      <path d="M-138,-158 L0,-222 L138,-158 L128,-152 L0,-210 L-128,-152Z" fill="#46525c" />
      <path d="M-134,-160 L0,-224 L134,-160 L118,-158 L0,-212 L-118,-158Z" fill="#f4f8fa" />
    </g>
  );
}
