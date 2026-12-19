import { StudyPlanner } from '@/components/StudyPlanner';
import { TopicLinks } from '@/components/StudyPage';
import { StudyPage } from '@/components/StudyPage';
export default function Guide() {
  return (
    <StudyPage
      title="HSC maths study planner"
      path="/hsc-maths-study-planner/"
      lead="Choose a course, topic and time limit. Build a session with time for answering, marking and retrying questions."
    >
      <StudyPlanner />
      <TopicLinks />
    </StudyPage>
  );
}
