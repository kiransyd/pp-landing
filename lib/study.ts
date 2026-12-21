export const courses = {
  advanced: {
    name: 'Advanced',
    path: 'advanced',
    hours: '3 hours',
    marks: 100,
    first: 10,
    lead: 'You followed the calculus example in class. Can you start a fresh one on your own? Try it here, then check the first line you felt unsure about.',
    focus: 'How do I find a stationary point?',
    tip: 'Differentiate the function, solve for a zero gradient, then substitute back into the original equation for the y-coordinate.',
    topics: [
      'Functions and graphs',
      'Trigonometric functions',
      'Sequences and series',
      'Differentiation',
      'Integration',
      'Probability and statistics',
    ],
    guide: 'differentiation',
  },
  'extension-1': {
    name: 'Extension 1',
    path: 'extension-1',
    hours: '2 hours',
    marks: 70,
    first: 10,
    lead: 'If you can do the base case but get stuck on the induction step, start there. Practise proofs, vectors and calculus with each step worked out.',
    focus: 'How do I add two vectors?',
    tip: 'Add matching components. Draw the second arrow from the tip of the first. The arrow from the starting point to the final tip is their sum.',
    topics: [
      'Polynomials',
      'Counting and the binomial theorem',
      'Proof by induction',
      'Vectors and projectile motion',
      'Inverse trigonometric functions',
      'Further calculus',
    ],
    guide: 'vectors',
  },
  'extension-2': {
    name: 'Extension 2',
    path: 'extension-2',
    hours: '3 hours',
    marks: 100,
    first: 10,
    lead: 'Sometimes the hardest part of a proof is seeing how to begin. Try one idea on paper, then ask Isaac to walk you through the step you couldn’t see.',
    focus: 'What does multiplying by i do?',
    tip: 'On an Argand diagram, multiplying a non-zero complex number by i rotates it 90° anticlockwise about the origin, preserving its distance from zero.',
    topics: [
      'Language of proof',
      'Inequalities and induction',
      'Further vectors',
      'Complex numbers',
      'Further integration',
      'Mechanics',
    ],
    guide: 'complex-numbers',
  },
  'standard-2': {
    name: 'Standard 2',
    path: 'standard',
    hours: '2 hours 30 minutes',
    marks: 100,
    first: 15,
    lead: 'Standard 2 practice papers are coming soon. Try the worked example here or choose Standard 2 when you create your free account.',
    focus: 'How does compound interest grow?',
    tip: 'Each year, interest is added to the balance. Next year’s interest is calculated on that new balance. This example assumes a fixed rate and no deposits or withdrawals.',
    topics: [
      'Algebra and relationships',
      'Investment and depreciation',
      'Loans and annuities',
      'Measurement',
      'Networks',
      'Statistics',
    ],
    guide: 'compound-interest',
  },
};
export type Course = keyof typeof courses;
export const courseIds = Object.keys(courses) as Course[];
export const examLink = (id: Course) =>
  'https://curriculum.nsw.edu.au/learning-areas/mathematics/mathematics-' +
  courses[id].path +
  '-11-12-2024/assessment/hsc-examinations';
export const courseLink = (id: Course) => '/hsc-maths-' + id + '/';
export const studyLinks = {
  'hsc-maths-2027': '2027 HSC exam guide',
  'hsc-maths-formula-sheet': 'Maths formula sheet',
  'hsc-maths-topic-questions': 'Questions by topic',
  'hsc-maths-mock-exams': 'Timed mock exams',
  'hsc-maths-worked-solutions': 'Worked solutions',
  isaac: 'Meet Isaac',
  'hsc-maths-study-planner': 'Study planner',
};
export const studyPath = (topic: string) => '/hsc-maths-' + topic + '/';
