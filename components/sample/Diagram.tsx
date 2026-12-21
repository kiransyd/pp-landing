import { questions } from './questions';
import s from './sample.module.css';

export function Diagram({
  id,
  solved = false,
  highlight = false,
}: {
  id: number;
  solved?: boolean;
  highlight?: boolean;
}) {
  const second = id >= 3;
  const type = questions[id].type;
  if (type === 'triangle') {
    const [leg, base, degrees] = second ? [6, 8, 30] : [4, 7, 60];
    const theta = (Math.PI * degrees) / 180;
    const x = 47 + ((leg * 196) / base) * Math.cos(theta);
    const y = 124 - ((leg * 196) / base) * Math.sin(theta);
    return (
      <svg
        className={s.diagram}
        viewBox="0 0 290 162"
        role="img"
        aria-label={`Sides ${leg} cm and ${base} cm meet at ${degrees} degrees`}
      >
        <path
          d={`M47 124 L${x} ${y} L243 124Z`}
          stroke="#393690"
          fill="#e6e6ff"
          strokeLinejoin="round"
          strokeWidth="2.2"
        />
        <path
          d={`M47 124 h27 A27 27 0 0 0 ${47 + 27 * Math.cos(theta)} ${124 - 27 * Math.sin(theta)}Z`}
          fill="#ffda70"
          stroke="#393690"
          strokeWidth="1.4"
        />
        <text x={second ? 85 : 73} y={second ? 116 : 108} fontSize={15}>
          {degrees}°
        </text>
        <text x={(x + 47) / 2 - 12} y={(y + 124) / 2 - 8} textAnchor="end">
          {leg} cm
        </text>
        <text x="145" y="147" textAnchor="middle">
          {base} cm
        </text>
        {(solved || highlight) && (
          <g className={s.enter} stroke="#007453" strokeWidth="1.8">
            <path d={`M${x} ${y}V124`} strokeDasharray="4 3" className={s.heightLine} />
            <path d={`M${x} 114h10v10`} fill="none" />
            <text x={x + 5} y={(124 + y) / 2 + 7} stroke="none" fill="#007453" fontStyle="italic">
              h
            </text>
          </g>
        )}
      </svg>
    );
  }
  if (type === 'curve') {
    // Plot from the vertex (145,123). Each vertical unit is 9px.
    const axis = second ? 226 : 65;
    const zero = second ? 87 : 96;
    const halfWidth = Math.sqrt(113 / (second ? 9 / 27 ** 2 : 18 / 40 ** 2));
    return (
      <svg
        className={s.diagram}
        viewBox="0 0 290 162"
        role="img"
        aria-label="Sketch of an upward-opening parabola with a minimum below the x-axis"
      >
        <path
          d={`M17 ${zero}H273m-6 -4l6 4 -6 4 M${axis} 147V12m-4 6l4 -6 4 6`}
          fill="none"
          stroke="#a2a0b4"
          strokeWidth="1.5"
        />
        <text x="270" y={zero + 19}>
          x
        </text>
        <text x={axis + (second ? -22 : 12)} y="22">
          y
        </text>
        <path
          d={`M${145 - halfWidth} 10 Q145 236 ${145 + halfWidth} 10`}
          fill="none"
          stroke="#4338ca"
          strokeWidth="3"
        />
        {(solved || highlight) && (
          <path className={s.tangent} d="M87 123H203" stroke="#007453" strokeWidth="2.5" />
        )}
        <circle cx="145" cy="123" r="5" fill="#4338ca" />
        <text x="145" y="147" textAnchor="middle">
          {solved ? questions[id].options[questions[id].answer] : 'x = ?'}
        </text>
      </svg>
    );
  }
  const balls = second ? 'OBOOBO' : 'BBOBO';
  return (
    <svg
      className={s.diagram}
      viewBox="0 0 290 162"
      role="img"
      aria-label={second ? 'Two blue and four orange counters' : 'Three blue and two orange counters'}
    >
      {balls.split('').map((letter, i) => (
        <g
          key={i}
          transform={`translate(${85 + 60 * (i % 3) + (i >= 3 && !second ? 30 : 0)},${i < 3 ? 50 : 110})`}
        >
          <g className={i === 0 && (highlight || solved) ? s.removed : undefined}>
            {(highlight || solved) && i === 0 && (
              <circle r="29" stroke="#4338ca" strokeWidth="2.5" strokeDasharray="4 3" fill="none" />
            )}
            <circle r="25" fill={letter === 'B' ? '#3564d4' : '#f99746'} />
            <text textAnchor="middle" y="6" fill={letter === 'B' ? 'white' : '#552907'}>
              {letter}
            </text>
          </g>
        </g>
      ))}
      {(solved || highlight) && (
        <text x="145" y="159" textAnchor="middle" fontSize="14">
          {second ? '3 orange left out of 5' : '2 blue left out of 4'}
        </text>
      )}
    </svg>
  );
}
