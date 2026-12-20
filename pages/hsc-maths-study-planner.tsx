import { StudyPlanner } from '@/components/StudyPlanner';
import { TopicLinks } from '@/components/StudyPage';
import { StudyPage } from '@/components/StudyPage';
export default function Guide() {
  return (
    <StudyPage
      title="HSC maths study planner"
      path="/hsc-maths-study-planner/"
      lead="If “study maths” has been on your list all day, make it smaller. Choose a topic and the time you actually have tonight."
    >
      <StudyPlanner />
      <TopicLinks />
    </StudyPage>
  );
}
