import { CoursePage, type CoursePageProps } from '@/components/course-page'

const courseFaqs = [
  { question: "What is HSC Mathematics Standard 2?", answer: "Standard 2 is a practical Year 12 mathematics course covering financial maths, statistics, networks, and measurement. It has no calculus and focuses on applied, real-world problem solving." },
  { question: "Is Standard 2 easier than Advanced?", answer: "It is different, not simply easier. Standard 2 replaces calculus with practical topics like networks and measurement. It suits students whose strengths are applied maths rather than algebraic rigour." },
  { question: "What topics are in the Standard 2 syllabus?", answer: "Topics include financial mathematics (loans, annuities), statistics (normal distribution, sampling), networks, measurement, rates and ratios, and algebraic modelling." },
  { question: "Can I get into university with Standard 2?", answer: "Yes, many non-STEM degrees accept Standard 2. However, most engineering, science, and commerce degrees require Advanced or higher. Check the prerequisites for your intended course." },
  { question: "Are Standard 2 papers available on PracticePapers.io?", answer: "Not yet. Standard 2 papers are coming soon. You can sign up free now and choose Standard 2 when you set up your account, and we will let you know as soon as they are ready. Advanced, Extension 1 and Extension 2 papers are available today." }
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "HSC Mathematics Standard 2",
  "description": "HSC Mathematics Standard 2 practice papers with step-by-step worked solutions are coming soon to PracticePapers.io. Sign up free to be notified.",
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
  metaTitle: "HSC Maths Standard 2: Practice Papers Coming Soon | PracticePapers.io",
  metaDescription: "Standard 2 practice papers are coming soon to PracticePapers.io. Sign up free now, choose Standard 2, and we'll let you know when they're ready.",
  path: '/hsc-maths-standard-2',
  jsonLd: [jsonLd, faqLd],
  badge: "Coming soon",
  h1: "HSC Maths Standard 2 papers are on the way",
  sub: "We're writing Standard 2 papers now. Sign up free today, choose Standard 2 when you set up your account, and we'll let you know as soon as they're ready.",
  heroCtaLabel: "Sign up and get notified",
  ctaButtonLabel: "Sign up and get notified",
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
  helpsHeading: "What's coming for Standard 2",
  helps: [
    { icon: 'target', title: "Topic-by-Topic Practice", body: "Drill one Standard 2 topic at a time, from networks to financial maths." },
    { icon: 'solutions', title: "Worked Solutions", body: "Each question will come with a step-by-step worked solution to mark yourself against." },
    { icon: 'tracking', title: "Weak-Areas Tracking", body: "As you mark your answers, PracticePapers will show which topics are costing you marks." },
    { icon: 'isaac', title: "Isaac AI Tutor", body: "Stuck on a step? Isaac will explain it in plain language." },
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
  ctaHeading: "Be first to know when Standard 2 papers land",
  ctaSub: "Sign up free and choose Standard 2. No credit card required.",
}

export default function Page() {
  return <CoursePage {...props} />
}
