import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { courses, getCourse, getLessonSummaries } from '@/data/courses';

export function generateStaticParams() {
  return courses.map((c) => ({ course: c.id }));
}

export async function generateMetadata({ params }: PageProps<'/[course]'>): Promise<Metadata> {
  const { course: courseId } = await params;
  const course = getCourse(courseId);
  return { title: course ? `Ôn tập ${course.name}` : 'Không tìm thấy khóa học' };
}

export default async function CoursePage({ params }: PageProps<'/[course]'>) {
  const { course: courseId } = await params;
  const course = getCourse(courseId);
  if (!course) notFound();
  const lessons = getLessonSummaries(course);
  const first = lessons.find((l) => l.available);

  return (
    <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 p-4 sm:p-6">
      <section className="from-primary to-primary-dark rounded-2xl bg-gradient-to-br p-8 text-white shadow-lg">
        <h1 className="mb-2 text-3xl font-bold">Ôn tập {course.name}</h1>
        <p className="opacity-90">{course.description}</p>
        {first && (
          <Link
            href={`/${course.id}/bai/${first.id}`}
            className="text-primary hover:bg-gold-light mt-5 inline-block rounded-lg bg-white px-5 py-2 font-semibold"
          >
            Bắt đầu Bài {first.id} →
          </Link>
        )}
      </section>

      <section className="mt-8" aria-label="Danh sách bài">
        <h2 className="mb-3 text-xl font-bold">Danh sách bài học</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {lessons.map((l) => (
            <li key={l.id}>
              <Link
                href={`/${course.id}/bai/${l.id}`}
                className="border-border hover:border-primary flex items-baseline gap-3 rounded-lg border bg-white px-4 py-3"
              >
                <span className="text-primary font-bold">Bài {l.id}</span>
                <span lang="zh-CN">{l.title}</span>
                {!l.available && <span className="text-muted ml-auto text-xs">Sắp có</span>}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
