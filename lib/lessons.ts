import type { Course } from './study';

type Lesson = {
  name: string;
  course: Course;
  question: string;
  explanation: string;
  problem: string;
  steps: string[];
  trap: string;
  tryIt: string;
  solution: string;
  related: string;
  samples?: number[];
};

export const lessons: Record<string, Lesson> = {
  differentiation: {
    name: 'Differentiation',
    course: 'advanced',
    question: 'How do you find a stationary point?',
    explanation:
      'At a stationary point the tangent is horizontal. Solve f′(x) = 0, then put each x-value back into f to get the coordinates. Check the sign of the derivative on each side to classify the point.',
    problem: 'Find and classify the stationary point of y = x² − 4x + 3.',
    steps: [
      'Differentiate each term. The gradient function is 2x − 4.',
      'Set 2x − 4 = 0. Adding 4 and dividing by 2 gives x = 2.',
      'At x = 2, y = 4 − 8 + 3 = −1.',
      'The gradient changes from negative to positive, so (2, −1) is a minimum.',
    ],
    trap: 'Solving y = 0 finds the x-intercepts. A stationary point can lie above or below the x-axis.',
    tryIt: 'Find the maximum of y = 6x − x².',
    solution:
      '6 − 2x = 0 gives x = 3. The gradient switches from positive to negative, so the maximum is 9 at x = 3.',
    related: 'integration',
    samples: [1, 4],
  },
  integration: {
    name: 'Integration',
    course: 'advanced',
    question: 'When does an integral give the area under a curve?',
    explanation:
      'A definite integral measures signed area. Where a graph lies below the x-axis, its contribution is negative. To find total geometric area, split at each crossing and add the magnitudes.',
    problem: 'Find the area between y = x − 1 and the x-axis from x = 0 to x = 3.',
    steps: [
      'Find the crossing at x = 1. A primitive is F(x) = x²/2 − x.',
      'From 0 to 1, F(1) − F(0) = −½. The area is ½.',
      'From 1 to 3, F(3) − F(1) = 3/2 + 1/2 = 2.',
      'The total area is ½ + 2 = 5/2 square units.',
    ],
    trap: 'The single integral gives 3/2 because the two regions partly cancel.',
    tryIt: 'Find the area for the same line from 0 to 2.',
    solution:
      'The two triangles each have base 1 and height 1. Their areas add to 1 square unit even though the integral is zero.',
    related: 'differentiation',
  },
  trigonometry: {
    name: 'Trigonometry',
    course: 'advanced',
    question: 'When can you use ½ab sin C?',
    explanation:
      'Use this area formula when you know two sides and their included angle. Dropping a perpendicular turns the sloping side into a height of b sin C.',
    problem: 'A triangle has sides of 5 cm and 8 cm enclosing a 30° angle. Find the area.',
    steps: [
      'Use 8 cm as the base. The perpendicular height is 5 sin 30° = 2.5 cm.',
      'Multiply half the base by the height. A = ½ × 8 × 2.5 = 10 cm².',
    ],
    trap: 'A side length is only the height if it meets the base at a right angle. Check your angle mode before evaluating a sine.',
    tryIt: 'Keep the sides but increase the included angle to 90°. What happens?',
    solution: 'The area doubles to 20 cm² because sin 90° = 1.',
    related: 'vectors',
    samples: [0, 3],
  },
  probability: {
    name: 'Probability',
    course: 'advanced',
    question: 'How does drawing without replacement change probability?',
    explanation:
      'After each draw, recount the available outcomes. For two events A and B, the chance of both is P(A) × P(B given A). Without replacement, the second probability depends on the first draw.',
    problem:
      'A bag has three red and two white counters. Find the probability of exactly one red in two random draws without replacement.',
    steps: [
      'Red then white has probability (3/5)(2/4) = 3/10.',
      'White then red has probability (2/5)(3/4) = 3/10.',
      'These orders cannot occur together. Add them to get 3/5.',
    ],
    trap: 'Exactly one red allows two possible orders. Counting only red first loses half the probability here.',
    tryIt: 'What is the chance of drawing two white counters?',
    solution: '(2/5)(1/4) = 1/10. Only one white counter remains after the first draw.',
    related: 'trigonometry',
    samples: [2, 5],
  },
  vectors: {
    name: 'Vectors',
    course: 'extension-1',
    question: 'How do you find a resultant vector?',
    explanation:
      'Add the horizontal components, then add the vertical components. In a diagram the second displacement begins at the tip of the first. The resultant goes from the start to the finish.',
    problem: 'Given a = (2, 2) and b = (2, −1), find the magnitude of a + b.',
    steps: [
      'The horizontal component is 2 + 2 = 4.',
      'The vertical component is 2 − 1 = 1, so the resultant is (4, 1).',
      'Use Pythagoras to get |a + b| = √(4² + 1²) = √17.',
    ],
    trap: 'Adding the two lengths gives the distance travelled along both arrows. The resultant measures the direct displacement.',
    tryIt: 'Choose t so that a + (t, −1) points straight up.',
    solution:
      'The horizontal component must vanish. Solving 2 + t = 0 gives t = −2 and the resultant is (0, 1).',
    related: 'complex-numbers',
  },
  'complex-numbers': {
    name: 'Complex numbers',
    course: 'extension-2',
    question: 'Why does multiplying by i rotate a point?',
    explanation:
      'Write z = a + bi. Since i² = −1, iz = −b + ai. On an Argand diagram that sends (a, b) to (−b, a), a quarter turn anticlockwise about the origin.',
    problem: 'For z = 3 + 2i, find iz and compare the moduli.',
    steps: [
      'Expand i(3 + 2i) = 3i + 2i².',
      'Replace i² with −1 to get −2 + 3i.',
      'Both distances from zero equal √13, since 3² + 2² = (−2)² + 3².',
    ],
    trap: 'Swapping the coordinates without changing a sign reflects the point in the line y = x.',
    tryIt: 'Find i³z for the same z.',
    solution: 'Three quarter turns give (2, −3), so i³z = 2 − 3i. Multiplying once more returns z.',
    related: 'vectors',
  },
  'compound-interest': {
    name: 'Compound interest',
    course: 'standard-2',
    question: 'How do you calculate compound interest?',
    explanation:
      'For a fixed rate per period r and n periods, the balance is P(1 + r)ⁿ. P is the initial deposit. Subtract P to find the interest alone, assuming no other transactions.',
    problem: 'A $1,000 deposit earns 5% per year compounded annually. Find the interest after five years.',
    steps: [
      'Write 5% as 0.05. Each year the balance is multiplied by 1.05.',
      'After five years the balance is $1,000 × 1.05⁵, or $1,276.28 to the nearest cent.',
      'Subtract the original $1,000. The interest earned is $276.28.',
    ],
    trap: 'The rate and the number of periods need matching units. Round the final result to cents.',
    tryIt: 'How much interest is earned in the second year alone?',
    solution: 'The second year starts at $1,050, so the interest is $1,050 × 0.05 = $52.50.',
    related: 'probability',
  },
};
