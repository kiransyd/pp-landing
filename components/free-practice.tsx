import posthog from 'posthog-js';
import { pageCourse } from '@/lib/appLink';
import { PracticeSet } from './practice/PracticeSet';
import { SignupLink } from './signup-link';
import styles from './free-practice.module.css';

export function FreeQuestion({ path }: { path?: string }) {
  return (
    <div className={path ? styles.course : styles.home}>
      <PracticeSet
        initial={pageCourse(path || '') || 'advanced'}
        switchable={!path}
        onAnswer={(course, topic, correct, part) =>
          posthog.capture('sample_answered', {
            course,
            topic,
            correct,
            part,
            surface: path ? 'course' : 'home',
          })
        }
        continueLink={(course, topic) => (
          <SignupLink location="sample_solution" course={course} topic={topic}>
            More practice on this topic →
          </SignupLink>
        )}
      />
    </div>
  );
}
