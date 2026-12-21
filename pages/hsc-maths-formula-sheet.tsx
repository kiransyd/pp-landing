import Link from 'next/link';
import s from '@/components/study.module.css';
import { studyPath } from '@/lib/study';
const formulas = [
  [
    'Triangle area',
    'A = ½ab sin C',
    'C must be the angle between sides a and b. In degrees, ½ × 4 × 7 × sin 60° gives 7√3 square units.',
    'trigonometry',
  ],
  [
    'Power rule',
    'd(xⁿ)/dx = nxⁿ⁻¹',
    'For positive integer powers, bring the exponent down and subtract one from it. The derivative of 3x⁴ is 12x³.',
    'differentiation',
  ],
  [
    'Definite integral',
    '∫ₐᵇ f(x) dx = F(b) − F(a)',
    'For a continuous function f with primitive F, evaluate at the upper limit first. Integrating 2x from 1 to 3 gives 9 − 1 = 8.',
    'integration',
  ],
  [
    'Conditional probability',
    'P(A ∩ B) = P(A) P(B | A)',
    'When P(A) is positive, multiply the chance of A by the chance of B once A has occurred.',
    'probability',
  ],
  [
    'Vector magnitude',
    '|v| = √(x² + y²)',
    'For v = (x, y), square the components before adding. A displacement of (3, −4) has length 5.',
    'vectors',
  ],
  [
    'Complex modulus',
    '|a + bi| = √(a² + b²)',
    'For real a and b this is the distance to the origin. Multiplying by i leaves it unchanged.',
    'complex-numbers',
  ],
  [
    'Compound growth',
    'A = P(1 + r)ⁿ',
    'Use a decimal rate per period. For 5% annual growth over two years, the multiplier is 1.05².',
    'compound-interest',
  ],
];
import { StudyPage } from '@/components/StudyPage';
export default function Guide() {
  return (
    <StudyPage
      title="HSC maths formula sheet"
      path="/hsc-maths-formula-sheet/"
      lead="Knowing the formula is one thing. Spotting when to use it can be trickier. Try these seven methods with worked examples in this independent revision guide."
    >
      <h2>Which formula should I use?</h2>
      {formulas.map(([label, formula, help, slug]) => (
        <div className={s.example} key={slug}>
          <h3>{label}</h3>
          <span className={s.formula}>{formula}</span>
          <p>{help}</p>
          <Link href={studyPath(slug)}>See a worked example</Link>
        </div>
      ))}
      <Link href="/hsc-maths-2027/">Check NESA exam information for your course</Link>
    </StudyPage>
  );
}
