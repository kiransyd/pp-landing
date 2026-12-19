import { useId, useState, type PointerEvent } from 'react';
import type { Course } from '@/lib/study';
import s from './study.module.css';

const number = (n: number) => String(Number(n.toFixed(2))).replace('-', '−');
const complex = (a: number, b: number) => number(a) + (b < 0 ? ' − ' : ' + ') + Math.abs(b) + 'i';
const money = (n: number) => n.toLocaleString('en-AU', { style: 'currency', currency: 'AUD' });
const choices = {
  advanced: {
    start: 3,
    min: 0,
    max: 4,
    ticks: 4,
    title: 'Find the flat tangent',
    label: 'x =',
    equation: 'y = x² − 4x + 3',
  },
  'extension-1': {
    start: 2,
    min: -4,
    max: 4,
    ticks: 1,
    title: 'Add the two vectors',
    label: 't =',
    equation: 'a = (2, 2)    b = (t, −1)',
  },
  'extension-2': {
    start: 1,
    min: 0,
    max: 4,
    ticks: 1,
    title: 'Rotate a complex number',
    label: 'Turns (n)',
    equation: 'z = 3 + 2i',
  },
  'standard-2': {
    start: 5,
    min: 1,
    max: 10,
    ticks: 1,
    title: 'Grow a $1,000 deposit',
    label: 'Years',
    equation: '5% interest, compounded annually',
  },
};
export function MathSketch({ course }: { course: Course }) {
  return <Sketch key={course} course={course} />;
}

function Sketch({ course }: { course: Course }) {
  const cfg = choices[course];
  const [t, change] = useState(cfg.start);
  const uid = useId().replace(/:/g, '');
  const curve = course === 'advanced',
    finance = course === 'standard-2',
    vectors = course === 'extension-1';
  const x = 103 + t * 57,
    y = 165 - 24 * (t - 2) ** 2,
    slope = 2 * t - 4;
  const vertices = [
    [3, 2],
    [-2, 3],
    [-3, -2],
    [2, -3],
    [3, 2],
  ];
  const [re, im] = vertices[t] ?? vertices[0];
  const amount = (i: number) => 1000 * 1.05 ** i;
  const result = curve
    ? slope === 0
      ? 'Gradient = 0  •  minimum'
      : 'Gradient = ' + number(slope)
    : finance
      ? 'Balance = ' + money(amount(t))
      : vectors
        ? 'a + b = (' + number(2 + t) + ', 1)'
        : 'iⁿz = ' + complex(re, im);
  const origin = vectors ? 150 : 215;
  const scale = vectors ? 36 : 29;
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string) => {
    const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
    return (
      <g stroke={color} strokeWidth="3.2" strokeLinecap="round" fill="none">
        <path d={'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2} />
        <path transform={'translate(' + x2 + ' ' + y2 + ') rotate(' + angle + ')'} d="M-10 -5L0 0L-10 5" />
      </g>
    );
  };
  function scrub(event: PointerEvent<SVGSVGElement>) {
    const svg = event.currentTarget;
    const matrix = svg.getScreenCTM();
    if (!matrix) return;
    const position = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse()).x;
    const value = curve ? (position - 103) / 57 : (position - 222) / 36;
    change(Math.max(cfg.min, Math.min(cfg.max, Math.round(value * cfg.ticks) / cfg.ticks)));
  }
  return (
    <figure className={s.sketch}>
      <figcaption>
        <span>{cfg.title}</span>
        <span className={s.tag}>{curve || vectors ? 'Drag me' : 'Try it'}</span>
      </figcaption>
      <div className={s.equation}>{cfg.equation}</div>
      <svg
        className={s.graph}
        data-drag={curve || vectors}
        onPointerDown={(event) => {
          if ((curve || vectors) && event.isPrimary && event.button === 0) {
            event.currentTarget.setPointerCapture(event.pointerId);
            scrub(event);
          }
        }}
        onPointerMove={(event) => {
          if ((curve || vectors) && event.isPrimary && event.currentTarget.hasPointerCapture(event.pointerId))
            scrub(event);
        }}
        viewBox="0 0 430 222"
        role="img"
        aria-label={cfg.title + '. ' + cfg.label + ' ' + t + '. ' + result}
      >
        <defs>
          <clipPath id={uid}>
            <rect x="10" y="4" width="410" height="211" rx="10" />
          </clipPath>
        </defs>
        {curve ? (
          <g clipPath={'url(#' + uid + ')'}>
            <path
              d="M28 141H405l-7 -4m7 4l-7 4 M103 207V10l-4 7m4 -7l4 7"
              stroke="#9494ab"
              fill="none"
              strokeWidth="1.5"
            />
            <text x="396" y="164">
              x
            </text>
            <text x="84" y="22">
              y
            </text>
            <path
              className={s.draw}
              pathLength="1"
              d="M46 -51 Q217 381 388 -51"
              fill="none"
              stroke="#4338ca"
              strokeWidth="3.6"
            />
            <path d={'M' + x + ' ' + y + 'V198'} stroke="#8079bb" strokeDasharray="4 4" />
            <text x={x} y="213" textAnchor="middle">
              x = {number(t)}
            </text>
            <g
              transform={
                'translate(' +
                x +
                ' ' +
                y +
                ') rotate(' +
                (Math.atan((-24 * slope) / 57) * 180) / Math.PI +
                ')'
              }
            >
              <path
                d="M-115 0H115"
                className={s.pen}
                pathLength="1"
                stroke="#008158"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle r="6.5" fill="#008158" stroke="white" strokeWidth="2" />
            </g>
          </g>
        ) : finance ? (
          <g>
            {Array.from({ length: 11 }, (_, i) => (
              <rect
                key={i}
                x={20 + i * 36}
                y={190 - (amount(i) - 900) / 4.6}
                width="24"
                height={(amount(i) - 900) / 4.6}
                fill={i === t ? '#008158' : i < t ? '#7367da' : '#dfdff1'}
                rx="5"
              />
            ))}
            <path d="M15 168.26H415" stroke="#383258" strokeDasharray="4 4" />
            <text x="20" y="211">
              Start
            </text>
            <text x="408" y="211" textAnchor="end">
              Year 10
            </text>
            <text x="20" y="30">
              Interest earned {money(amount(t) - 1000)}
            </text>
          </g>
        ) : (
          <g>
            <path d={'M18 112H410 M' + origin + ' 8V214'} stroke="#9899af" fill="none" />
            <text x="401" y="135" textAnchor="end">
              {vectors ? 'x' : 'Re'}
            </text>
            <text x={origin + 8} y="22">
              {vectors ? 'y' : 'Im'}
            </text>
            {vectors ? (
              <>
                {arrow(origin, 112, 222, 40, '#4338ca')}
                {arrow(222, 40, 222 + t * scale, 76, '#c25532')}
                {arrow(origin, 112, 222 + t * scale, 76, '#008158')}
                <circle cx={222 + t * scale} cy="76" r="5.5" fill="#008158" stroke="white" strokeWidth="2" />
                <text x="167" y="65" fill="#4338ca">
                  a
                </text>
                <text x={t < 0 ? 222 + t * 18 : 239 + t * 18} y={t < 0 ? 31 : 51} fill="#a94325">
                  b
                </text>
              </>
            ) : (
              <>
                <circle
                  cx={origin}
                  cy="112"
                  r={Math.sqrt(13) * scale}
                  stroke="#a49edc"
                  strokeDasharray="4 5"
                  fill="none"
                />
                <path d="M215 112L302 54" stroke="#9187b9" strokeWidth="2" strokeDasharray="5 3" />
                <text x="312" y="56">
                  z
                </text>
                {arrow(origin, 112, origin + re * scale, 112 - im * scale, '#4338ca')}
                <text x="24" y="34">
                  {90 * t}°
                </text>
              </>
            )}
          </g>
        )}
      </svg>
      <div className={s.readout}>
        <span>
          {cfg.label} <b>{number(t)}</b>
        </span>
        <output aria-live="polite">{result}</output>
      </div>
      <input
        aria-label={curve ? 'Move the tangent' : vectors ? 'Change the horizontal component of b' : cfg.label}
        aria-valuetext={number(t) + ', ' + result}
        type="range"
        min={cfg.min}
        max={cfg.max}
        step={1 / cfg.ticks}
        value={t}
        onChange={(e) => change(e.target.valueAsNumber)}
      />
    </figure>
  );
}
