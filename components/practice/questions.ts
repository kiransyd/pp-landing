export const courses = {
  advanced: 'Advanced',
  standard2: 'Standard 2',
  extension1: 'Extension 1',
  extension2: 'Extension 2',
};
export type Course = keyof typeof courses;

type Prompt = {
  ask: string;
  hint: string;
  working: string;
};
export type Step = Prompt &
  ({ options: [string, string, string, string]; correct: number } | { value: number; unit: string });
export type Problem = {
  title: string;
  topic: string;
  given: string;
  diagram:
    | 'curve'
    | 'velocity'
    | 'prizes'
    | 'network'
    | 'loan'
    | 'stall'
    | 'vectors'
    | 'remainder'
    | 'wins'
    | 'locus'
    | 'integral'
    | 'sequence';
  parts: [Step, Step];
};

// Original, two-part problems. The second part builds on the first result.
export const sets: Record<Course, Problem[]> = {
  advanced: [
    {
      title: 'Tangents and intersections',
      topic: '11.4',
      diagram: 'curve',
      given:
        'The curve y = x³ − 3x has a tangent at P, where x = 1. The same line meets the curve again at Q.',
      parts: [
        {
          ask: 'Which equation describes the tangent at P?',
          options: ['y = 0', 'y = −2', 'x = 1', 'y = 3x − 5'],
          correct: 1,
          hint: 'The derivative gives the slope. You still need the height of P.',
          working:
            'Differentiate to get 3x² − 3. At x = 1 the slope is zero, so the line is horizontal. P has height 1³ − 3 = −2, giving y = −2.',
        },
        {
          ask: 'What is the x-coordinate of Q?',
          value: -2,
          unit: 'x',
          hint: 'The point of tangency gives a repeated root at x = 1.',
          working:
            'Set x³ − 3x = −2. The equation becomes (x − 1)²(x + 2) = 0. The double root gives P. The other factor gives x = −2.',
        },
      ],
    },
    {
      title: 'Distance and displacement',
      topic: '12.4',
      diagram: 'velocity',
      given: 'A car moves along a straight track with velocity v(t) = 2t − 4 m/s for the first five seconds.',
      parts: [
        {
          ask: 'What is its displacement after five seconds?',
          value: 5,
          unit: 'm',
          hint: 'The area below the time axis counts as negative displacement.',
          working:
            'Velocity changes sign at t = 2. The two triangular areas are −½ × 2 × 4 = −4 and ½ × 3 × 6 = 9. The displacement is −4 + 9 = 5 m.',
        },
        {
          ask: 'How far did the car travel altogether?',
          value: 13,
          unit: 'm',
          hint: 'Reversing direction does not erase the distance already travelled.',
          working:
            'Add the magnitudes of both areas. The car travels 4 m backwards and 9 m forwards, a total of 13 m.',
        },
      ],
    },
    {
      title: 'Geometric series',
      topic: '12.2',
      diagram: 'prizes',
      given: 'A competition pays $320 for first place. Each subsequent prize is 75% of the one before it.',
      parts: [
        {
          ask: 'How much does fifth place receive?',
          value: 101.25,
          unit: '$',
          hint: 'Count the reductions between first place and fifth place.',
          working: 'There are four reductions. The fifth prize is 320 × (3/4)⁴ = $101.25.',
        },
        {
          ask: 'A sponsor gives $975 for five prizes. What is the result?',
          options: ['$1.25 short', '$1.25 left', '$23.75 left', '$35 short'],
          correct: 0,
          hint: 'Use the sum of five terms, starting at $320.',
          working:
            'The prizes total $320 + $240 + $180 + $135 + $101.25 = $976.25. The sponsor needs to add $1.25.',
        },
      ],
    },
  ],
  standard2: [
    {
      title: 'Critical path and float',
      topic: '12.7',
      diagram: 'network',
      given:
        'Printing and baking start together. Packing follows printing. Loading waits for packing and baking to finish.',
      parts: [
        {
          ask: 'How much float does printing have?',
          value: 2,
          unit: 'hours',
          hint: 'Compare the two paths before loading starts.',
          working:
            'Printing and packing take 5 + 2 = 7 hours. Baking takes 9 hours. Printing can slip by 9 − 7 = 2 hours before loading is delayed.',
        },
        {
          ask: 'Printing now takes 4 hours longer. How many hours after the start does loading finish?',
          value: 12,
          unit: 'hours',
          hint: 'Recalculate both branches before adding the shared task.',
          working:
            'The printing branch now takes 5 + 4 + 2 = 11 hours. Loading starts at hour 11 and finishes at hour 12. Only two hours of delay affect the finish.',
        },
      ],
    },
    {
      title: 'Reducing balance loans',
      topic: '12.2',
      diagram: 'loan',
      given:
        'A $1,500 loan accrues 1% interest monthly, then a $200 repayment is made. Round each interest charge to cents.',
      parts: [
        {
          ask: 'What is the balance after two payments?',
          value: 1128.15,
          unit: '$',
          hint: 'Interest in month two uses the balance after the first payment.',
          working:
            'Month 1 ends at $1,500 + $15 − $200 = $1,315. Month 2 adds $13.15 interest. Subtracting $200 leaves $1,128.15.',
        },
        {
          ask: 'How much more principal does the second payment repay than the first?',
          value: 1.85,
          unit: '$',
          hint: 'Split each $200 payment between interest and principal.',
          working:
            'The first payment removes $185 of principal. The second removes $186.85 because less interest accrues. The difference is $1.85.',
        },
      ],
    },
    {
      title: 'Break-even analysis',
      topic: '12.1',
      diagram: 'stall',
      given:
        'A stall pays $84 to hire a grill. It sells each wrap for $6 and pays $2.40 per wrap in ingredients. All wraps sell.',
      parts: [
        {
          ask: 'Which rule gives the profit from selling n wraps?',
          options: ['6n − 84', '3.6n + 84', '2.4n − 84', '3.6n − 84'],
          correct: 3,
          hint: 'Subtract the cost of ingredients for each wrap and the hire fee once.',
          working: 'Revenue is 6n and costs are 84 + 2.4n. Subtracting gives 3.6n − 84 dollars.',
        },
        {
          ask: 'How many wraps must sell to make a profit of at least $100?',
          value: 52,
          unit: 'wraps',
          hint: 'The profit must cover the $100 target after the fixed cost.',
          working:
            'Solve 3.6n − 84 ≥ 100. Dividing 184 by 3.6 gives 51.11… . At 51 wraps the profit is $99.60, so 52 are needed.',
        },
      ],
    },
  ],
  extension1: [
    {
      title: 'Vector projection',
      topic: '12.2',
      diagram: 'vectors',
      given:
        'Resolve the displacement u = (7, 1) into two components, one parallel to d = (3, 4) and one perpendicular to d.',
      parts: [
        {
          ask: 'Which vector is the component parallel to d?',
          options: ['(4, −3)', '(3, 4)', '(21, 4)', '(5, 0)'],
          correct: 1,
          hint: 'Multiply d by the ratio (u · d) / (d · d).',
          working:
            'The dot product u · d = 21 + 4 = 25. Also d · d = 9 + 16 = 25. The multiplier is 1, so the projection is (3, 4).',
        },
        {
          ask: 'Which vector is the perpendicular component?',
          options: ['(4, −3)', '(−4, 3)', '(3, −4)', '(10, 5)'],
          correct: 0,
          hint: 'The two components must add to u. Check the result with a dot product.',
          working:
            'Subtract the parallel component. (7, 1) − (3, 4) = (4, −3). Its dot product with d is 12 − 12 = 0.',
        },
      ],
    },
    {
      title: 'Polynomial remainders',
      topic: '11.2',
      diagram: 'remainder',
      given: 'P(x) is a polynomial with P(2) = 9 and P(−1) = 0. Divide it by (x − 2)(x + 1).',
      parts: [
        {
          ask: 'What is the remainder?',
          options: ['9', '3x − 3', '9x + 9', '3x + 3'],
          correct: 3,
          hint: 'The remainder is at most linear. Evaluate it at both roots of the divisor.',
          working:
            'Write R(x) = ax + b. Then 2a + b = 9 and −a + b = 0. Subtract to get 3a = 9, so a = b = 3.',
        },
        {
          ask: 'What is the remainder when P(x)² is divided by the same quadratic?',
          options: ['9x + 9', '81', '27x + 27', '27x − 27'],
          correct: 2,
          hint: 'At the two roots, the values now become 81 and 0.',
          working:
            'The new remainder still has degree less than two. It vanishes at −1, so write it as k(x + 1). At x = 2, 3k = 81, giving k = 27.',
        },
      ],
    },
    {
      title: 'Conditional probability',
      topic: '12.6',
      diagram: 'wins',
      given:
        'A team plays four independent games. It has a 0.4 probability of winning each game. At least two wins are needed to qualify.',
      parts: [
        {
          ask: 'What is the probability of qualifying? Give your answer as a decimal.',
          value: 0.5248,
          unit: '',
          hint: 'Subtract the cases of zero and one win from 1.',
          working:
            'P(0) = 0.6⁴ = 0.1296 and P(1) = 4 × 0.4 × 0.6³ = 0.3456. The result is 1 − 0.4752 = 0.5248.',
        },
        {
          ask: 'Given that the team qualified, what is the probability it won all four games?',
          options: ['16/41', '1/16', '2/41', '1/25'],
          correct: 2,
          hint: 'Every team with four wins has qualified. Divide its probability by the qualifying probability.',
          working:
            'All four wins have probability 0.4⁴ = 0.0256. Conditional on qualifying, the probability is 0.0256 / 0.5248 = 2/41.',
        },
      ],
    },
  ],
  extension2: [
    {
      title: 'A locus in the Argand plane',
      topic: '12.3',
      diagram: 'locus',
      given:
        'Let z = x + iy satisfy |z − 2| = |z + 2i| and |z| ≤ 2. The diagram shows the two fixed points and the boundary of the disc.',
      parts: [
        {
          ask: 'Which line contains the locus?',
          options: ['y = x', 'y = 2 − x', 'y = −x', 'y = x − 2'],
          correct: 2,
          hint: 'Equal distances define a perpendicular bisector. Check the midpoint of 2 and −2i.',
          working:
            'Equate squared distances. (x − 2)² + y² = x² + (y + 2)² simplifies to −4x = 4y. Hence y = −x.',
        },
        {
          ask: 'Which endpoints belong to the locus?',
          options: ['±√2(1 − i)', '±2(1 − i)', '±√2(1 + i)', 'Neither endpoint'],
          correct: 0,
          hint: 'Use x² + y² = 4 at the boundary. Check whether equality is allowed.',
          working:
            'Substitute y = −x to get 2x² = 4. Then x = ±√2 and z = ±√2(1 − i). The inequality includes both endpoints.',
        },
      ],
    },
    {
      title: 'Integration by parts',
      topic: '12.4',
      diagram: 'integral',
      given:
        'Let I be the area under y = x² cos x from x = 0 to x = π/2. Use radians and let J be the integral of x sin x over the same interval.',
      parts: [
        {
          ask: 'Which expression follows from one integration by parts?',
          options: ['I = 2J', 'I = π²/4 − 2J', 'I = π/2 − J', 'I = π²/4 + 2J'],
          correct: 1,
          hint: 'Differentiate x² and integrate cos x. Keep the term at the upper limit.',
          working:
            'The boundary term x² sin x contributes π²/4 at the top and zero at the bottom. The remaining integral is twice J, which is subtracted.',
        },
        {
          ask: 'What is the exact value of I?',
          options: ['π²/4 + 2', 'π²/4 − 1', '2 − π²/4', 'π²/4 − 2'],
          correct: 3,
          hint: 'Integrate J by parts using the antiderivative −cos x for sin x.',
          working:
            'An antiderivative of x sin x is −x cos x + sin x. This gives J = 1 − 0 = 1, so I = π²/4 − 2. The result is positive, as the shaded area requires.',
        },
      ],
    },
    {
      title: 'Recurrence and induction',
      topic: '12.1',
      diagram: 'sequence',
      given: 'The sequence starts at a₁ = 2 and satisfies aₙ₊₁ = (2aₙ + 5)/3. Consider the gap bₙ = 5 − aₙ.',
      parts: [
        {
          ask: 'What is the ratio bₙ₊₁ / bₙ?',
          options: ['2/3', '1/3', '3/2', '−2/3'],
          correct: 0,
          hint: 'Replace aₙ₊₁ in the new gap with the given recurrence.',
          working:
            'Subtract (2aₙ + 5)/3 from 5. The result is (10 − 2aₙ)/3 = (2/3)bₙ. Since b₁ = 3, every gap is positive.',
        },
        {
          ask: 'What is the first n for which aₙ exceeds 4.9?',
          value: 10,
          unit: 'n',
          hint: 'The gap must be strictly less than 0.1. Remember that the exponent starts at zero.',
          working:
            'The recurrence gives bₙ = 3(2/3)ⁿ⁻¹. At n = 9 the gap is about 0.1171. At n = 10 it is about 0.0780. The gaps decrease, so 10 is the first such index.',
        },
      ],
    },
  ],
};
