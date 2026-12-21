import type { GetStaticPaths, GetStaticProps } from 'next';
import { lessons } from '@/lib/lessons';
import { TopicPage } from '@/components/StudyPage';

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: Object.keys(lessons).map((topic) => ({ params: { guide: 'hsc-maths-' + topic } })),
  fallback: false,
});
export const getStaticProps: GetStaticProps = async ({ params }) => ({
  props: { topic: String(params?.guide).replace(/^hsc-maths-/, '') },
});
export default TopicPage;
