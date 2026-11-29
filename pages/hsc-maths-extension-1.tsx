import { CoursePage, type CoursePageProps } from '@/components/course-page'

const courseFaqs = [
  {
    question: "What is HSC Mathematics Extension 1?",
    answer: "Mathematics Extension 1 is an accelerated Year 12 course for students who have excelled in Advanced Mathematics. It covers harder calculus, trigonometry, vectors, proof, and statistical inference. It is a 1-unit extension course taken alongside Mathematics Advanced."
  },
  {
    question: "Do I need Extension 1 for university?",
    answer: "Many engineering, physics, and mathematics degrees either require or strongly recommend Extension 1. It is assumed knowledge for a large number of STEM degrees at UNSW, USyd, and other Go8 universities."
  },
  {
    question: "What topics are in the Extension 1 syllabus?",
    answer: "Key topics include further trigonometry (compound angles, double angles, t-formulae), calculus (rates of change, projectile motion, harder integration), vectors, proof by induction, and statistical inference (sample means, confidence intervals)."
  },
  {
    question: "How is Extension 1 different from Extension 2?",
    answer: "Extension 1 is 1 unit and builds directly on Advanced. Extension 2 is a further 1 unit (2 units total of extension) and is the most difficult high-school maths in NSW, covering complex numbers, mechanics, and advanced proof."
  },
  {
    question: "How can PracticePapers.io help with Extension 1?",
    answer: "We offer Extension 1-style questions across the syllabus topics, with instant worked solutions, weak-areas tracking, and the Isaac AI tutor for step-by-step explanations. Free during beta."
  }
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "HSC Mathematics Extension 1",
  "description": "Interactive HSC Maths Extension 1 practice: mark yourself against worked solutions, with weak-areas tracking and an AI tutor.",
  "provider": { "@type": "Organization", "name": "PracticePapers.io", "url": "https://practicepapers.io" }
}

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": courseFaqs.map(f => ({ "@type": "Question", "name": f.question, "acceptedAnswer": { "@type": "Answer", "text": f.answer } }))
}

const props: CoursePageProps = {
  metaTitle: "HSC Maths Extension 1: Practice Questions & Worked Solutions | PracticePapers.io",
  metaDescription: "Master HSC Mathematics Extension 1 with interactive practice questions, step-by-step worked solutions, weak-areas tracking, and Isaac AI tutor. Free during beta.",
  path: '/hsc-maths-extension-1',
  jsonLd: [jsonLd, faqLd],
  h1: "HSC Maths Extension 1 Practice That Actually Works",
  sub: "Master further trigonometry, vectors, proof, and statistical inference with interactive practice, instant worked solutions, and AI-powered weak-areas tracking. Free during beta.",
  introHeading: "What is HSC Mathematics Extension 1?",
  intro: "Extension 1 is an accelerated Year 12 course for students who have excelled in Advanced Mathematics. It covers harder calculus, trigonometry, vectors, formal proof, and statistical inference. It is a 1-unit extension course taken alongside Mathematics Advanced, and it is assumed knowledge for many STEM degrees.",
  topicsHeading: "Extension 1 Syllabus Topics",
  topics: [
    { glyph: "cos 2θ", title: "Further Trigonometry", body: "Compound angle formulas, double and half angles, t-formulae, and solving harder trig equations." },
    { glyph: "∫", title: "Harder Calculus", body: "Rates of change, projectile motion, integration by substitution and parts, and volumes of revolution." },
    { glyph: "→v", title: "Vectors", body: "Vector operations, dot product, projections, and geometric proofs in 2D and 3D." },
    { glyph: "∀n", title: "Proof", body: "Proof by mathematical induction for sums, divisibility, and inequalities." },
    { glyph: "μ", title: "Statistical Inference", body: "Sample means, confidence intervals, and the distribution of the sample proportion." },
    { glyph: "⇄", title: "Connections", body: "Linking topics across Advanced and Extension 1 to solve multi-step problems." },
  ],
  helpsHeading: "How PracticePapers.io Helps You Master Extension 1",
  helps: [
    { icon: 'target', title: "Topic-by-Topic Practice", body: "Drill specific syllabus topics, from induction proofs to projectile motion. Questions are organised by NESA syllabus topic." },
    { icon: 'solutions', title: "Instant Worked Solutions", body: "Every question comes with a step-by-step worked solution. No more flipping to the back of a textbook: get feedback instantly." },
    { icon: 'tracking', title: "Weak-Areas Tracking", body: "The platform learns where you lose marks and shows you exactly which topics to focus on." },
    { icon: 'isaac', title: "Isaac AI Tutor", body: "Stuck on a question? Isaac explains it step by step, in English, Arabic, Chinese, Vietnamese, or Hindi." },
  ],
  comparison: [
    ["Mark yourself against worked solutions", "yes", "no", "partial: Manual"],
    ["Worked solutions", "yes: Every question", "partial: Some", "yes"],
    ["Weak-areas tracking", "yes: Automatic", "no", "partial: Subjective"],
    ["AI tutor (multi-language)", "yes", "no", "no"],
    ["Available 24/7", "yes", "yes", "no: Scheduled"],
    ["Cost", "Free (beta)", "Free", "$40-80/hr"],
  ],
  faqs: courseFaqs,
  ctaHeading: "Start Practising Extension 1 Today",
  ctaSub: "Free during beta. No credit card required.",
}

export default function Page() {
  return <CoursePage {...props} />
}
