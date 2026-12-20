// All examples and tutor cues are authored here. Nothing is sent to the app.
export const questions = [
  {
    topic: 'Trigonometry',
    type: 'triangle',
    label: 'Area of a triangle',
    ask: 'What is the area of this triangle?',
    options: ['7 cm²', '7√3 cm²', '14 cm²', '14√3 cm²'],
    answer: 1,
    feedback: [
      'Check the angle. Halving 4 gives you the height for 30°. This angle is 60°.',
      'The height is 4 sin 60°, so the area is 7√3 cm².',
      '14 cm² would work if the height were 4 cm. Look at the dashed line. It’s shorter than the sloping side.',
      'Check the last step. A triangle takes up half the parallelogram with the same base and height.',
    ],
    hint: 'You have two sides and the angle between them. Which area formula uses those three things?',
    why: 'Why use sine?',
    reason:
      'Imagine dropping a perpendicular from the top corner. The height is the sloping side times sin 60°. That turns ½ × base × height into ½ab sin C.',
    steps: [
      ['Use the included angle', 'A = ½ab sin C'],
      ['Put in the two lengths', 'A = ½ × 4 × 7 × sin 60°'],
      ['Use sin 60° = √3 / 2', 'A = 7√3 cm²'],
    ],
    trap: 'A height of 4 cm would give 14 cm². The sloping side is 4 cm, so the height must be smaller.',
    similar: 3,
  },
  {
    topic: 'Differentiation',
    type: 'curve',
    label: 'Stationary points',
    ask: 'Where is the stationary point of y = 2x² − 8x + 5?',
    options: ['x = −2', 'x = 4', 'x = 2', 'x = 0'],
    answer: 2,
    feedback: [
      'Check the sign. In 4x − 8 = 0, adding 8 to both sides gives 4x = 8.',
      'Try putting 4 into the derivative. The gradient is still positive there.',
      'At x = 2 the tangent is flat. You can check it with 4(2) − 8 = 0.',
      'It’s the gradient that has to be zero. Where does the curve flatten out?',
    ],
    hint: 'Imagine resting a ruler against the curve at its lowest point. What gradient would that ruler have?',
    why: 'Why set the derivative to zero?',
    reason:
      'The derivative measures the slope of the tangent. At the turning point, the tangent is horizontal. Its slope is zero, even though the graph is below the x-axis.',
    steps: [
      ['Differentiate each term', 'dy/dx = 4x − 8'],
      ['Set the gradient to zero', '4x − 8 = 0'],
      ['Add 8 and divide by 4', 'x = 2'],
    ],
    trap: 'Solving y = 0 finds the x-intercepts. For a stationary point, solve dy/dx = 0.',
    similar: 4,
  },
  {
    topic: 'Probability',
    type: 'balls',
    label: 'Without replacement',
    ask: 'Draw two counters at random without replacement. What is the chance both are blue?',
    options: ['3/10', '9/25', '2/5', '3/5'],
    answer: 0,
    feedback: [
      'After one blue there are two blues left out of four counters.',
      '9/25 would work if you put the first blue back. Count what’s left after you keep it.',
      'Look at the total again. Once you’ve drawn a blue there are only four counters left.',
      'That’s the chance of one blue. Now you need a second blue from the four left.',
    ],
    hint: 'There are three blue counters to start with. Take one out. How many blue counters and how many total counters are left?',
    why: 'Why multiply the chances?',
    reason:
      'Both draws must be blue. Take the fraction of first draws that are blue, then keep only the fraction of those with a second blue.',
    steps: [
      ['First draw, three of five are blue', 'P(B₁) = 3/5'],
      ['After a blue, two of four are blue', 'P(B₂ | B₁) = 2/4'],
      ['Multiply along this path', '3/5 × 2/4 = 3/10'],
    ],
    trap: 'Multiplying 3/5 by 3/5 assumes the first counter went back in. Here it stays out.',
    similar: 5,
  },
  {
    topic: 'Trigonometry',
    type: 'triangle',
    label: 'Area of a triangle',
    ask: 'Find the area using the two sides and the angle shown.',
    options: ['24 cm²', '12√3 cm²', '48 cm²', '12 cm²'],
    answer: 3,
    feedback: [
      'That would use 6 cm as the height. The sloping side is 6 cm. What’s the vertical height?',
      'Check which angle you used. The sine of 30° is ½.',
      'That’s the product of the two lengths. For a triangle, take half and include the sine of the angle.',
      'The vertical height is 3 cm, so half the base times the height gives 12 cm².',
    ],
    hint: 'The 30° angle lies between the two given sides. Start with half their product, then account for the angle.',
    why: 'How do I find the height?',
    reason:
      'The height is opposite the 30° angle. In the right triangle formed by dropping a perpendicular, height divided by 6 is sin 30°.',
    steps: [
      ['Use the included angle', 'A = ½ab sin C'],
      ['Substitute the measurements', 'A = ½ × 6 × 8 × sin 30°'],
      ['Use sin 30° = ½', 'A = 12 cm²'],
    ],
    trap: 'The 6 cm side is on a slope. The perpendicular height is only 3 cm.',
    similar: 0,
  },
  {
    topic: 'Differentiation',
    type: 'curve',
    label: 'Stationary points',
    ask: 'At what x-value does y = x² + 6x + 5 have its minimum?',
    options: ['x = 3', 'x = −6', 'x = −3', 'x = 5'],
    answer: 2,
    feedback: [
      'Look at the sign in 2x + 6 = 0. Subtract 6 from both sides.',
      'One step left. If 2x = −6, what does x equal?',
      'At x = −3 the tangent is flat and the curve opens upwards.',
      'The 5 tells you the height at x = 0. Look to the left of the vertical axis for the lowest point.',
    ],
    hint: 'The parabola opens upwards. At its minimum the tangent is flat. Find the expression for its gradient first.',
    why: 'How do I know it’s a minimum?',
    reason:
      'The coefficient of x² is positive, so this parabola opens upwards. Its only stationary point is the bottom of the curve.',
    steps: [
      ['Differentiate the quadratic', 'dy/dx = 2x + 6'],
      ['A horizontal tangent has zero slope', '2x + 6 = 0'],
      ['Subtract 6 and divide by 2', 'x = −3'],
    ],
    trap: 'Keep the minus sign when you move 6 across the equals sign. Check that 2(−3) + 6 = 0.',
    similar: 1,
  },
  {
    topic: 'Probability',
    type: 'balls',
    label: 'Without replacement',
    ask: 'Draw two counters at random without replacement. What is the chance both are orange?',
    options: ['4/9', '2/5', '2/3', '1/3'],
    answer: 1,
    feedback: [
      '4/9 works if the first orange goes back in. Take it out before counting again.',
      'The chance changes from 4 in 6 to 3 in 5 after the first orange.',
      'That’s the chance of the first orange. Now count the oranges left for the second draw.',
      'Try counting what’s left after one orange. Three of the five remaining counters are orange.',
    ],
    hint: 'After removing one orange counter, count what is left. The total changes as well as the number of orange counters.',
    why: 'Why does the denominator change?',
    reason:
      'A fraction describes the possible outcomes at that moment. The second draw is from five counters because the first is still in your hand.',
    steps: [
      ['First draw, four of six are orange', 'P(O₁) = 4/6'],
      ['After an orange, three of five remain orange', 'P(O₂ | O₁) = 3/5'],
      ['Multiply and simplify', '4/6 × 3/5 = 2/5'],
    ],
    trap: '4/9 would come from returning the first counter before the second draw.',
    similar: 2,
  },
] as const;

export type Question = (typeof questions)[number];
export const letters = ['A', 'B', 'C', 'D'];
export const timedSet = [3, 4, 5];
export type Answers = Partial<Record<number, number>>;
export function score(ids: number[], answers: Answers) {
  return ids.filter((id) => answers[id] === questions[id].answer).length;
}
