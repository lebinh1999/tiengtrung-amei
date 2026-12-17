import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LessonView } from '@/components/lesson/lesson-view';
import { courses, getBookPages, getCourse, getLesson, getLessonSummaries } from '@/data/courses';

export function generateStaticParams() {
  return courses.flatMap((c) =>
    getLessonSummaries(c).map((l) => ({ course: c.id, id: String(l.id) })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<'/[course]/bai/[id]'>): Promise<Metadata> {
  const { course: courseId, id } = await params;
  const course = getCourse(courseId);
  const summary = course && getLessonSummaries(course).find((l) => l.id === Number(id));
  return {
    title:
      course && summary
        ? `${course.name} · Bài ${summary.id}: ${summary.title}`
        : 'Không tìm thấy bài',
  };
}

export default async function LessonPage({ params }: PageProps<'/[course]/bai/[id]'>) {
  const { course: courseId, id } = await params;
  const course = getCourse(courseId);
  if (!course) notFound();
  const summary = getLessonSummaries(course).find((l) => l.id === Number(id));
  if (!summary) notFound();
  const lesson = getLesson(course, summary.id);

  return (
    <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 p-4 sm:p-6">
      <header className="mb-6">
        <p className="text-primary text-sm font-semibold">
          {course.name} · Bài {summary.id}
        </p>
        <h1 lang="zh-CN" className="text-3xl font-bold">
          {summary.title}
        </h1>
        {summary.titleVi && <p className="text-muted">{summary.titleVi}</p>}
      </header>
      {lesson ? (
        <LessonView
          courseId={course.id}
          lesson={lesson}
          bookPages={getBookPages(course, lesson.id)}
        />
      ) : (
        <p className="border-border rounded-xl border bg-white p-6 text-center">
          Bài này đang được biên soạn. Quay lại sau nhé!
        </p>
      )}
    </main>
  );
}
