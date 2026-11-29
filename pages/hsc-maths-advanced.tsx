import { CoursePage, type CoursePageProps } from '@/components/course-page'

const courseFaqs = [
  {
    question: "What is HSC Mathematics Advanced?",
    answer: "HSC Mathematics Advanced is a calculus-based Year 12 mathematics course in the NSW HSC curriculum. It covers functions, trigonometric functions, differential and integral calculus, exponential and logarithmic functions, financial mathematics, and statistical analysis. It is a 2-unit course designed for students who need mathematics for university study in science, engineering, economics, or related fields."
  },
  {
    question: "How is HSC Maths Advanced different from Standard 2?",
    answer: "HSC Mathematics Advanced includes calculus (differentiation and integration), which Standard 2 does not. Advanced is more mathematically rigorous and is a prerequisite for many university STEM courses. Standard 2 focuses on practical applications like financial maths, statistics, and networks without calculus."
  },
  {
    question: "What topics are in the HSC Maths Advanced syllabus?",
    answer: "The HSC Mathematics Advanced syllabus covers: Functions (including polynomial, exponential, logarithmic, and trigonometric), Trigonometric Functions, Calculus (differentiation and integration of various functions), Financial Mathematics (sequences, series, annuities), and Statistical Analysis (probability, discrete/continuous random variables, normal distribution, sampling)."
  },
  {
    question: "Do I need Maths Advanced for university?",
    answer: "HSC Mathematics Advanced is a prerequisite or assumed knowledge for many university courses including engineering, science, computer science, economics, commerce, and health sciences. Check specific university course requirements, as some may require Extension 1 or Extension 2 instead."
  },
  {
    question: "How can PracticePapers.io help with HSC Maths Advanced?",
    answer: "PracticePapers.io offers HSC-style practice questions for every Advanced syllabus topic, worked solutions to mark yourself against, weak-areas tracking to identify where you lose marks, and the Isaac AI tutor for personalised explanations in multiple languages. Free during beta."
  }
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "HSC Mathematics Advanced",
  "description": "Interactive HSC Maths Advanced practice: mark yourself against worked solutions, with weak-areas tracking and an AI tutor. Covers all NESA syllabus topics.",
  "provider": { "@type": "Organization", "name": "PracticePapers.io", "url": "https://practicepapers.io" }
}

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": courseFaqs.map(f => ({ "@type": "Question", "name": f.question, "acceptedAnswer": { "@type": "Answer", "text": f.answer } }))
}

const props: CoursePageProps = {
  metaTitle: "HSC Maths Advanced: Practice Questions, Worked Solutions & Formula Sheet | PracticePapers.io",
  metaDescription: "Master HSC Mathematics Advanced with interactive practice questions, step-by-step worked solutions, weak-areas tracking, and Isaac AI tutor. Free during beta.",
  path: '/hsc-maths-advanced',
  jsonLd: [jsonLd, faqLd],
  h1: "HSC Maths Advanced Practice That Actually Works",
  sub: "Master calculus, functions, and trigonometry with interactive practice questions, instant worked solutions, and AI-powered weak-areas tracking. Free during beta.",
  introHeading: "What is HSC Mathematics Advanced?",
  intro: "HSC Mathematics Advanced is a 2-unit calculus-based course in the NSW Higher School Certificate. It is designed for students who intend to study mathematics or related disciplines at university, including engineering, science, economics, and computer science. The course builds on Year 11 Advanced Mathematics and introduces more complex calculus, financial mathematics, and statistical analysis.",
  topicsHeading: "HSC Maths Advanced Syllabus Topics",
  topics: [
    { glyph: "f(x)", title: "Functions", body: "Polynomial, exponential, logarithmic, and trigonometric functions. Graphing, transformations, and function algebra." },
    { glyph: "sin θ", title: "Trigonometric Functions", body: "Radian measure, trigonometric identities, solving equations, and applications to real-world problems." },
    { glyph: "d/dx", title: "Calculus: Differentiation", body: "Rules of differentiation, chain/product/quotient rules, implicit differentiation, rates of change, optimisation." },
    { glyph: "∫", title: "Calculus: Integration", body: "Anti-differentiation, definite integrals, area under curves, trapezoidal rule, and applications." },
    { glyph: "$", title: "Financial Mathematics", body: "Sequences and series, arithmetic and geometric progressions, compound interest, annuities, and loans." },
    { glyph: "σ", title: "Statistical Analysis", body: "Probability, discrete and continuous random variables, normal distribution, sampling, and confidence intervals." },
  ],
  helpsHeading: "How PracticePapers.io Helps You Master HSC Maths Advanced",
  helps: [
    { icon: 'target', title: "Topic-by-Topic Practice", body: "Drill specific syllabus topics, from differentiation rules to normal distribution. Every question aligned to NESA outcomes." },
    { icon: 'solutions', title: "Instant Worked Solutions", body: "Every question comes with a step-by-step worked solution. No more flipping to the back of a textbook: get feedback instantly." },
    { icon: 'tracking', title: "Weak-Areas Tracking", body: "The platform learns where you lose marks and shows you exactly which topics to focus on. Stop wasting time on things you already know." },
    { icon: 'isaac', title: "Isaac AI Tutor", body: "Stuck on a question? Isaac explains it step by step, in English, Arabic, Chinese, Vietnamese, or Hindi. Like having a tutor on call 24/7." },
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
  ctaHeading: "Start Practising HSC Maths Advanced Today",
  ctaSub: "Free during beta. No credit card required.",
}

export default function Page() {
  return <CoursePage {...props} />
}
