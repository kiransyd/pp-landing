import { CoursePage, type CoursePageProps } from '@/components/course-page'

const courseFaqs = [
  { question: "Where can I find HSC maths past papers?", answer: "The official source is NESA's HSC exam papers archive. PracticePapers.io also organises past-paper-style questions by topic with instant worked solutions, which is useful for targeted drill practice." },
  { question: "How should I use past papers to study?", answer: "Start topic-by-topic: pull every question on one area across several years. Closer to the exam, sit full papers under timed conditions, then mark brutally and redo every mistake within 48 hours." },
  { question: "Are the questions on PracticePapers.io real past paper questions?", answer: "The finder links to official NESA papers. Our own practice questions are written to match the style, difficulty, and format of real NESA HSC papers, organised by syllabus topic for each course." },
  { question: "Do you have Extension 1 and 2 past papers?", answer: "Yes. We cover Advanced, Extension 1 and Extension 2 now, plus Standard 2 topic practice. Full Standard 2 papers are coming soon. Questions are organised by both topic and year." },
  { question: "Is PracticePapers.io free?", answer: "Yes, full access is free during the beta period. No credit card required." }
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "HSC Mathematics Past Papers",
  "description": "Find official NESA exam questions by topic and year. For extra practice, try original HSC-style questions with worked solutions.",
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
  metaTitle: "HSC Maths Past Papers: Practice by Topic & Full Exam | PracticePapers.io",
  metaDescription: "Find official NESA exam questions by topic and year. For extra practice, try original HSC-style questions with worked solutions.",
  path: '/hsc-maths-past-papers',
  jsonLd: [jsonLd, faqLd],
  h1: "HSC Maths Past Papers: Practice by Topic & Full Exam",
  sub: "Find official NESA exam questions by topic and year. For extra practice, try original HSC-style questions with worked solutions.",
  introHeading: "What is HSC Mathematics Past Papers?",
  intro: "Past HSC papers are the best preparation for the exam, but only if you use them well. PracticePapers.io organises past-paper-style questions by topic and by year, so you can drill one area or sit a full timed paper, then get instant feedback on every question.",
  topicsHeading: "Past Papers Syllabus Topics",
  topics: [
    { glyph: "∑", title: "By Topic", body: "Pull every question on one topic (probability, calculus, trig) across multiple years to see the patterns NESA reuses." },
    { glyph: "100", title: "Full Papers", body: "Sit complete past-paper-style exams under timed conditions to build stamina and exam strategy." },
    { glyph: "✓", title: "Mark Yourself", body: "Mark yourself against step-by-step worked solutions for every question, then see where the marks went." },
    { glyph: "%", title: "Track Progress", body: "See exactly which topics cost you marks so your next session targets the right areas." },
    { glyph: "4", title: "Every Course", body: "Advanced, Extension 1 and Extension 2 papers in one place, plus Standard 2 topic practice. Full Standard 2 papers are coming soon." },
    { glyph: "?", title: "AI Explanations", body: "Isaac walks you through any question step by step, in your language." },
  ],
  helpsHeading: "How PracticePapers.io Helps You Master Past Papers",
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
  ctaHeading: "Start Practising Past Papers Today",
  ctaSub: "Free during beta. No credit card required.",
}

export default function Page() {
  return <CoursePage {...props} />
}
