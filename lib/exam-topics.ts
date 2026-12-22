type Part = { q: string; m: number; code: string; guide: number };
export type Grid = {
  labels: Record<string, string>;
  prefix: string;
  exams: {
    year: number;
    pack: string;
    pdf: string;
    paper: string;
    pages: number[];
    first: number;
    last: number;
    parts: Part[];
  }[];
};
export const aliases: Record<string, string> = {
  'MS-M6': 'trigonometry sine cosine',
  'MS-F1': 'finance financial mathematics',
  'MS-F4': 'finance financial mathematics interest repayments',
  'MS-F5': 'finance financial mathematics',
  'MS-N3': 'networks critical path analysis',
  'MS-S4': 'statistics regression correlation',
  'MA-C1': 'derivatives calculus',
  'MA-C2': 'differentiation derivatives',
  'MA-C3': 'applications of differentiation optimisation calculus',
  'MA-C4': 'integral calculus',
  'MA-E1': 'logarithms',
  'MA-T2': 'trigonometry',
  'MA-T3': 'trigonometry',
  'MA-M1': 'finance financial mathematics',
  'MA-S2': 'regression correlation',
  'ME-T1': 'trigonometry',
  'ME-T2': 'trigonometry',
  'ME-T3': 'trigonometry',
  'ME-P1': 'proof',
  'MEX-P2': 'proof',
  'MEX-C1': 'integral calculus',
  'MEX-M1': 'applications of calculus',
};
