import type { Course, CourseSummary, Lesson, LessonSummary } from '@/types/lesson';
import { hsk4 } from './hsk4';

/**
 * Danh sách khóa học. Thêm HSK5: tạo thư mục `hsk5/` (cùng cấu trúc với `hsk4/`),
 * export một `Course` rồi thêm vào mảng này.
 */
export const courses: Course[] = [hsk4];

export function getCourse(id: string): Course | undefined {
  return courses.find((c) => c.id === id);
}

export function getLesson(course: Course, id: number): Lesson | undefined {
  return course.lessons.find((l) => l.id === id);
}

/** Các trang sách scan của một bài (nếu khóa học có sách chứa bài đó). */
export function getBookPages(course: Course, lessonId: number) {
  for (const book of course.books ?? []) {
    const section = book.sections.find((s) => s.lesson === lessonId);
    if (section) return { book, section };
  }
  return undefined;
}

export function getLessonSummaries(course: Course): LessonSummary[] {
  return course.titles.map((title, index) => {
    const id = index + 1;
    const full = getLesson(course, id);
    return { id, title, titleVi: full?.titleVi, available: Boolean(full) };
  });
}

export function getCourseSummaries(): CourseSummary[] {
  return courses.map((c) => ({
    id: c.id,
    name: c.name,
    description: c.description,
    lessons: getLessonSummaries(c),
  }));
}
