import type { Problem } from './questions';

const ink = '#4840c1';
const teal = '#007c69';
const muted = '#838599';
const plots = {
  curve: {
    label: 'y = x³ − 3x',
    x: 176,
    y: 106,
    dx: 56,
    dy: 28,
    from: -2.18,
    to: 2.18,
    f: (x: number) => x ** 3 - 3 * x,
  },
  velocity: {
    label: 'v(t) = 2t − 4',
    x: 48,
    y: 120,
    dx: 50,
    dy: 15,
    from: 0,
    to: 5,
    f: (x: number) => 2 * x - 4,
  },
  integral: {
    label: 'y = x² cos x',
    x: 38,
    y: 174,
    dx: 168,
    dy: 220,
    from: 0,
    to: Math.PI / 2,
    f: (x: number) => x * x * Math.cos(x),
  },
  stall: {
    label: 'Revenue and costs',
    x: 34,
    y: 183,
    dx: 7,
    dy: 0.65,
    from: 0,
    to: 39,
    f: (x: number) => 6 * x,
  },
};

function Plot({ kind }: { kind: keyof typeof plots }) {
  const { label, x, y, dx, dy, from, to, f } = plots[kind];
  const line = Array.from({ length: 161 }, (_, i) => {
    const t = from + ((to - from) * i) / 160;
    return (x + dx * t).toFixed(2) + ',' + (y - dy * f(t)).toFixed(2);
  }).join(' ');
  return (
    <>
      <path d={'M18 ' + y + ' H332 M' + x + ' 12 V198'} stroke={muted} />
      {(kind === 'velocity' || kind === 'integral') && (
        <polygon
          points={x + ',' + y + ' ' + line + ' ' + (x + dx * to) + ',' + y}
          fill="#d8d5fc"
          opacity=".7"
        />
      )}
      <polyline points={line} stroke={ink} strokeWidth="2.6" fill="none" />
      {kind === 'curve' && (
        <>
          <path d="M30 162 H325" stroke={teal} strokeWidth="2" strokeDasharray="6 4" />
          <circle cx="64" cy="162" r="5" fill={teal} />
          <circle cx="232" cy="162" r="5" fill={teal} />
          <text x="49" y="185">
            Q
          </text>
          <text x="226" y="186">
            P
          </text>
          <text x="331" y="100">
            x
          </text>
          <text x="158" y="20">
            y
          </text>
          <text x="200" y="35" fill={ink}>
            {label}
          </text>
        </>
      )}
      {kind === 'velocity' && (
        <>
          <text x="66" y="31">
            v (m/s)
          </text>
          <text x="16" y="185">
            −4
          </text>
          <text x="295" y="141">
            t (s)
          </text>
          <text x="300" y="25">
            6
          </text>
          <text x="273" y="111">
            5
          </text>
        </>
      )}
      {kind === 'integral' && (
        <>
          <text x="57" y="34">
            {label}
          </text>
          <text x="26" y="194">
            0
          </text>
          <text x="290" y="194">
            π/2
          </text>
        </>
      )}
      {kind === 'stall' && (
        <>
          <path d="M34 128.4 L307 67.56" stroke={teal} strokeWidth="2.4" />
          <text fill={ink} x="200" y="30">
            Revenue
          </text>
          <text fill={teal} x="262" y="101">
            Cost
          </text>
          <text x="12" y="132">
            84
          </text>
          <text x="16" y="27">
            $
          </text>
          <text x="286" y="202">
            wraps
          </text>
        </>
      )}
    </>
  );
}

export function Diagram({ kind }: { kind: Problem['diagram'] }) {
  return (
    <svg
      viewBox="0 0 350 210"
      width="350"
      height="210"
      aria-hidden={kind !== 'network'}
      role={kind === 'network' ? 'img' : undefined}
      aria-label={
        kind === 'network'
          ? 'Print 5 hours then pack 2 hours, in parallel with baking 9 hours. Load 1 hour.'
          : undefined
      }
      fill="#28273e"
      fontSize="15"
      fontFamily="Georgia, serif"
    >
      {(kind === 'curve' || kind === 'integral' || kind === 'velocity' || kind === 'stall') && (
        <Plot kind={kind} />
      )}
      {kind === 'network' && (
        <>
          <path
            d="M13 105 L58 53 H166 L228 105 H327 M13 105 L110 157 L228 105"
            fill="none"
            stroke={ink}
            strokeWidth="2"
          />
          {[
            [13, 105],
            [58, 53],
            [166, 53],
            [228, 105],
            [327, 105],
            [110, 157],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r={5} fill={ink} />
          ))}
          <text x="24" y="34">
            Print · 5 h
          </text>
          <text x="140" y="34">
            Pack · 2 h
          </text>
          <text x="82" y="186">
            Bake · 9 h
          </text>
          <text x="242" y="91">
            Load · 1 h
          </text>
        </>
      )}
      {kind === 'vectors' && (
        <>
          <path d="M34 12 V178 H334" stroke={muted} fill="none" />
          <path d="M34 178 L139 38 M129 43 L139 38 L137 50" stroke={ink} strokeWidth="3" fill="none" />
          <path d="M34 178 L279 143 M268 139 L279 143 L269 150" stroke={teal} strokeWidth="3" fill="none" />
          <path d="M139 38 L279 143" stroke={muted} strokeWidth="2" strokeDasharray="5 5" />
          <text x="151" y="35" fill={ink}>
            d = (3, 4)
          </text>
          <text x="238" y="126" fill={teal}>
            u = (7, 1)
          </text>
          <text x="20" y="196">
            O
          </text>
        </>
      )}
      {kind === 'locus' && (
        <>
          <circle cx="175" cy="100" r="76" stroke={ink} strokeWidth="2" fill="#e2e1fd" fillOpacity=".7" />
          <path d="M15 100 H335 M175 7 V200" stroke={muted} />
          <circle cx="251" cy="100" r="5" fill={teal} />
          <circle cx="175" cy="176" r="5" fill={teal} />
          <text x="260" y="93">
            2
          </text>
          <text x="185" y="193">
            −2i
          </text>
          <text x="186" y="17">
            Im
          </text>
          <text x="309" y="92">
            Re
          </text>
        </>
      )}
      {kind === 'prizes' &&
        [1, 0.75, 0.75 ** 2, 0.75 ** 3, 0.75 ** 4].map((scale, i) => (
          <g key={i}>
            <rect
              x={35 + 59 * i}
              width="42"
              rx="4"
              y={170 - 122 * scale}
              height={122 * scale}
              fill={i === 4 ? teal : ink}
              opacity={i === 4 ? 1 : 0.77}
            />
            <text x={56 + 59 * i} y={161 - 122 * scale} textAnchor="middle">
              {i === 0 ? '$320' : i === 4 ? '?' : ''}
            </text>
            <text x={56 + i * 59} y="191" textAnchor="middle">
              {i + 1}
            </text>
          </g>
        ))}
      {kind === 'loan' && (
        <>
          <path d="M45 98 H305" stroke={ink} strokeWidth="2" />
          {['$1,500', '+1%', '−$200', '+1%', '−$200'].map((t, i) => (
            <g key={i}>
              <circle cx={45 + i * 65} cy="98" r="5" fill={i % 2 ? teal : ink} />
              <text textAnchor="middle" x={45 + i * 65} y={i % 2 ? 126 : 80}>
                {t}
              </text>
            </g>
          ))}
          <text x="111" y="163">
            Two monthly cycles
          </text>
        </>
      )}
      {kind === 'remainder' && (
        <>
          <path d="M24 154 H325 M151 12 V195" stroke={muted} />
          <path d="M54 190 L286 16" stroke={ink} strokeWidth="2.4" fill="none" />
          <circle cx="102" cy="154" r="5" fill={teal} />
          <circle cx="249" cy="43.5" r="5" fill={teal} />
          <text x="48" y="140">
            (−1, 0)
          </text>
          <text x="262" y="59">
            (2, 9)
          </text>
          <text x="26" y="36">
            R(x) = ax + b
          </text>
        </>
      )}
      {kind === 'wins' &&
        [0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={21 + i * 63} y={71} width={56} height={60} rx="8" fill={i < 2 ? '#dadce9' : teal} />
            <text fill={i < 2 ? ink : 'white'} fontSize="24" x={49 + i * 63} y="109" textAnchor="middle">
              {i}
            </text>
            {i === 0 && (
              <text x="21" y="52">
                Wins out of four games
              </text>
            )}
            {i === 2 && (
              <text x="208" y="158" fill={teal}>
                Qualifies
              </text>
            )}
          </g>
        ))}
      {kind === 'sequence' && (
        <>
          <path d="M31 16 V184 H334" stroke={muted} fill="none" />
          <path d="M31 34 H334" stroke={teal} strokeDasharray="4 3" />
          <text x="12" y="39">
            5
          </text>
          <text x="12" y="166">
            2
          </text>
          {Array.from({ length: 12 }, (_, i) => (
            <circle key={i} cx={54 + i * 24} cy={34 + 126 * (2 / 3) ** i} r="4.5" fill={ink} />
          ))}
          <text x="314" y="201">
            n
          </text>
          <text x="47" y="201">
            1
          </text>
        </>
      )}
    </svg>
  );
}
