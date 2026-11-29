import { CoursePage, type CoursePageProps } from '@/components/course-page'

const courseFaqs = [
  { question: "What is HSC Mathematics Standard 2?", answer: "Standard 2 is a practical Year 12 mathematics course covering financial maths, statistics, networks, and measurement. It has no calculus and focuses on applied, real-world problem solving." },
  { question: "Is Standard 2 easier than Advanced?", answer: "It is different, not simply easier. Standard 2 replaces calculus with practical topics like networks and measurement. It suits students whose strengths are applied maths rather than algebraic rigour." },
  { question: "What topics are in the Standard 2 syllabus?", answer: "Topics include financial mathematics (loans, annuities), statistics (normal distribution, sampling), networks, measurement, rates and ratios, and algebraic modelling." },
  { question: "Can I get into university with Standard 2?", answer: "Yes, many non-STEM degrees accept Standard 2. However, most engineering, science, and commerce degrees require Advanced or higher. Check the prerequisites for your intended course." },
  { question: "How can PracticePapers.io help with Standard 2?", answer: "We offer Standard 2-style questions across every syllabus topic, instant worked solutions, weak-areas tracking, and the Isaac AI tutor. Free during beta." }
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "HSC Mathematics Standard 2",
  "description": "Master HSC Mathematics Standard 2 with interactive practice, step-by-step worked solutions, weak-areas tracking, and Isaac AI tutor. Free during beta.",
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
  metaTitle: "HSC Maths Standard 2: Practice Questions & Worked Solutions | PracticePapers.io",
  metaDescription: "Master HSC Mathematics Standard 2 with interactive practice, step-by-step worked solutions, weak-areas tracking, and Isaac AI tutor. Free during beta.",
  path: '/hsc-maths-standard-2',
  jsonLd: [jsonLd, faqLd],
  h1: "HSC Maths Standard 2: Practice Questions & Worked Solutions",
  sub: "Master HSC Mathematics Standard 2 with interactive practice, step-by-step worked solutions, weak-areas tracking, and Isaac AI tutor. Free during beta.",
  introHeading: "What is HSC Mathematics Standard 2?",
  intro: "Mathematics Standard 2 is a practical Year 12 course focused on real-world maths: financial mathematics, statistics, networks, and measurement. It does not include calculus, making it a strong choice for students whose strengths lie in applied problem-solving rather than algebra.",
  topicsHeading: "Standard 2 Syllabus Topics",
  topics: [
    { glyph: "$", title: "Financial Mathematics", body: "Earning, spending, investing, depreciation, loans, and annuities using sequences and series." },
    { glyph: "σ", title: "Statistics", body: "Data analysis, normal distribution, and sampling in real-world contexts." },
    { glyph: "G", title: "Networks", body: "Shortest paths, minimum spanning trees, and critical path analysis." },
    { glyph: "cm²", title: "Measurement", body: "Area, volume, surface area, and trigonometry in practical situations." },
    { glyph: "a:b", title: "Rates & Ratios", body: "Applying rates, ratios, and percentages to everyday problems." },
    { glyph: "y=mx+c", title: "Algebra & Modelling", body: "Using formulae and linear relationships to model real situations." },
  ],
  helpsHeading: "How PracticePapers.io Helps You Master Standard 2",
  helps: [
    { icon: 'target', title: "Topic-by-Topic Practice", body: "Drill specific syllabus topics. Every question aligned to NESA outcomes." },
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
  ctaHeading: "Start Practising Standard 2 Today",
  ctaSub: "Free during beta. No credit card required.",
}

export default function Page() {
  return <CoursePage {...props} />
}
