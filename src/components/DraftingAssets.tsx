export function CrosshairGrid({ className = '' }: { className?: string }) {
  const ticks = [14, 52, 90, 128, 166];
  return (
    <svg
      className={className}
      width="180"
      height="180"
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
    >
      {/* Corner brackets */}
      <path d="M8 14V8H14" stroke="rgba(66,66,66,0.45)" strokeWidth="1" />
      <path d="M166 8H172V14" stroke="rgba(66,66,66,0.45)" strokeWidth="1" />
      <path d="M8 166V172H14" stroke="rgba(66,66,66,0.45)" strokeWidth="1" />
      <path d="M172 166V172H166" stroke="rgba(66,66,66,0.45)" strokeWidth="1" />
      {/* Edge T-ticks */}
      {[52, 90, 128].map((pos) => (
        <g key={pos} stroke="rgba(66,66,66,0.4)" strokeWidth="1">
          <path d={`M${pos} 8V15`} />
          <path d={`M${pos - 4} 8H${pos + 4}`} />
          <path d={`M${pos} 165V172`} />
          <path d={`M${pos - 4} 172H${pos + 4}`} />
          <path d={`M8 ${pos}H15`} />
          <path d={`M8 ${pos - 4}V${pos + 4}`} />
          <path d={`M165 ${pos}H172`} />
          <path d={`M172 ${pos - 4}V${pos + 4}`} />
        </g>
      ))}
      {/* Interior crosshairs */}
      {ticks.slice(1, 4).map((x) =>
        ticks.slice(1, 4).map((y) => (
          <g key={`${x}-${y}`} stroke="rgba(66,66,66,0.4)" strokeWidth="1">
            <line x1={x - 5} y1={y} x2={x + 5} y2={y} />
            <line x1={x} y1={y - 5} x2={x} y2={y + 5} />
          </g>
        ))
      )}
      {/* Diagonal mid crosshairs */}
      {[33, 71, 109, 147].map((x) =>
        [33, 71, 109, 147].map((y) => (
          <g key={`d-${x}-${y}`} stroke="rgba(66,66,66,0.28)" strokeWidth="1">
            <line x1={x - 4} y1={y} x2={x + 4} y2={y} />
            <line x1={x} y1={y - 4} x2={x} y2={y + 4} />
          </g>
        ))
      )}
    </svg>
  );
}

export function TechnicalEmblem({ className = '' }: { className?: string }) {
  const cells = Array.from({ length: 17 }, (_, i) => i * 10);
  return (
    <svg
      className={className}
      width="304"
      height="304"
      viewBox="0 0 304 304"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="152" cy="152" r="149" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
      <rect x="46" y="46" width="212" height="212" stroke="rgba(255,255,255,0.38)" strokeWidth="1" />
      <line x1="152" y1="3" x2="152" y2="301" stroke="rgba(255,255,255,0.32)" strokeWidth="1" />
      <line x1="3" y1="152" x2="301" y2="152" stroke="rgba(255,255,255,0.32)" strokeWidth="1" />
      <g transform="translate(72, 72)">
        {cells.map((v) => (
          <g key={v} stroke="rgba(255,255,255,0.38)" strokeWidth="0.75">
            <line x1={v} y1="0" x2={v} y2="160" />
            <line x1="0" y1={v} x2="160" y2={v} />
          </g>
        ))}
        <rect x="0" y="0" width="160" height="160" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
      </g>
    </svg>
  );
}

export function DraftingRuler({ className = '' }: { className?: string }) {
  const segments = Array.from({ length: 10 }, (_, i) => i);
  const segW = 130;
  return (
    <svg
      className={className}
      viewBox="0 0 1312 36"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <line x1="6" y1="10" x2="1306" y2="10" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
      <line x1="6" y1="18" x2="1306" y2="18" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
      {segments.map((i) => {
        const x = 6 + i * segW;
        return (
          <g key={i}>
            {i % 2 === 0 ? (
              <rect x={x} y="10" width={segW} height="4" fill="rgba(255,255,255,0.45)" />
            ) : (
              <rect x={x} y="14" width={segW} height="4" fill="rgba(255,255,255,0.45)" />
            )}
            <line x1={x} y1="10" x2={x} y2="23" stroke="rgba(255,255,255,0.55)" strokeWidth="1" />
            <text
              x={x}
              y="33"
              fill="rgba(255,255,255,0.5)"
              fontSize="9"
              fontFamily="'Geist Mono', monospace"
              textAnchor="middle"
            >
              {i}
            </text>
          </g>
        );
      })}
      <line x1="1306" y1="10" x2="1306" y2="23" stroke="rgba(255,255,255,0.55)" strokeWidth="1" />
      <text
        x="1306"
        y="33"
        fill="rgba(255,255,255,0.5)"
        fontSize="9"
        fontFamily="'Geist Mono', monospace"
        textAnchor="end"
      >
        10
      </text>
    </svg>
  );
}
