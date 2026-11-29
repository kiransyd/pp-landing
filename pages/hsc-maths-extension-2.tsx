import { CoursePage, type CoursePageProps } from '@/components/course-page'

const courseFaqs = [
  { question: "What is HSC Mathematics Extension 2?", answer: "Extension 2 is the most advanced high-school maths course in NSW. It is a 1-unit extension taken on top of Advanced and Extension 1, covering complex numbers, mechanics, and advanced proof. It is intended for the top maths students." },
  { question: "Do universities care about Extension 2?", answer: "Yes. Strong performance in Extension 2 is highly regarded for admission to competitive degrees like engineering, advanced science, and mathematics at Go8 universities. It also contributes significantly to the ATAR." },
  { question: "What topics are in the Extension 2 syllabus?", answer: "Key topics include complex numbers (De Moivre's theorem, Argand diagrams), mechanics (projectile and circular motion), advanced proof and inequalities, further calculus, and polynomials." },
  { question: "How is Extension 2 different from Extension 1?", answer: "Extension 2 goes deeper and introduces entirely new areas (complex numbers, mechanics) not covered in Extension 1. It is the hardest course and assumes fluency in both Advanced and Extension 1." },
  { question: "How can PracticePapers.io help with Extension 2?", answer: "We offer Extension 2-style questions across the syllabus topics, instant worked solutions, weak-areas tracking, and the Isaac AI tutor for step-by-step explanations. Free during beta." }
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "HSC Mathematics Extension 2",
  "description": "Master HSC Mathematics Extension 2 with interactive practice, step-by-step worked solutions, weak-areas tracking, and Isaac AI tutor. Free during beta.",
  "provider": {
    "@type": "Organization",
    "name": "PracticePapers.io",
    "url": "https://practicepapers.io"
  }
}

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": courseFaqs.map(f => ({ "@type": "Question", "name": f.question, "acceptedAnswer": { "@type": "Answer", "text": f.answer } }))
}

const props: CoursePageProps = {
  metaTitle: "HSC Maths Extension 2: Practice Questions & Worked Solutions | PracticePapers.io",
  metaDescription: "Master HSC Mathematics Extension 2 with interactive practice, step-by-step worked solutions, weak-areas tracking, and Isaac AI tutor. Free during beta.",
  path: '/hsc-maths-extension-2',
  jsonLd: [jsonLd, faqLd],
  h1: "HSC Maths Extension 2: Practice Questions & Worked Solutions",
  sub: "Master HSC Mathematics Extension 2 with interactive practice, step-by-step worked solutions, weak-areas tracking, and Isaac AI tutor. Free during beta.",
  introHeading: "What is HSC Mathematics Extension 2?",
  intro: "Extension 2 is the most difficult high-school mathematics course in NSW. It is a further 1-unit extension (2 units of extension total, taken alongside Advanced and Extension 1) and covers complex numbers, mechanics, and advanced proof. It is designed for the strongest maths students and is highly regarded for admission to competitive STEM degrees.",
  topicsHeading: "Extension 2 Syllabus Topics",
  topics: [
    { glyph: "ℂ", title: "Complex Numbers", body: "Arithmetic in Cartesian and polar form, De Moivre's theorem, and geometric representation on the Argand plane." },
    { glyph: "F=ma", title: "Mechanics", body: "Motion under forces, projectile and resisted motion, and circular motion using calculus." },
    { glyph: "∀n", title: "Proof & Inequalities", body: "Harder induction, inequalities, and proof by contradiction across algebra and geometry." },
    { glyph: "∫", title: "Advanced Calculus", body: "Integration techniques, volumes, and differential equations at the highest school level." },
    { glyph: "x³", title: "Polynomials & Curves", body: "Roots of polynomials, curve sketching, and the geometry of conic sections." },
    { glyph: "⇒", title: "Synthesis", body: "Multi-part problems that combine several topics into a single extended question." },
  ],
  helpsHeading: "How PracticePapers.io Helps You Master Extension 2",
  helps: [
    { icon: 'target', title: "Topic-by-Topic Practice", body: "Drill specific syllabus topics. Questions are organised by NESA syllabus topic." },
    { icon: 'solutions', title: "Instant Worked Solutions", body: "Every question comes with a step-by-step worked solution. Get feedback instantly." },
    { icon: 'tracking', title: "Weak-Areas Tracking", body: "The platform learns where you lose marks and shows you exactly which topics to focus on." },
    { icon: 'isaac', title: "Isaac AI Tutor", body: "Stuck? Isaac explains it step by step, in English, Arabic, Chinese, Vietnamese, or Hindi." },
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
  ctaHeading: "Start Practising Extension 2 Today",
  ctaSub: "Free during beta. No credit card required.",
}

export default function Page() {
  return <CoursePage {...props} />
}
