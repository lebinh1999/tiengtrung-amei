import Link from 'next/link';
import { getCourseSummaries } from '@/data/courses';

const features = [
  {
    icon: '📖',
    title: 'Ôn tập từ vựng',
    desc: 'Flashcard, ghép từ và danh sách từ kèm ví dụ, cụm từ thường gặp.',
  },
  {
    icon: '✍️',
    title: 'Luyện bài tập',
    desc: 'Điền chỗ trống, chọn từ, trắc nghiệm bài khóa, chấm điểm ngay.',
  },
  {
    icon: '🎯',
    title: 'Kiểm tra trình độ',
    desc: 'Làm lại nhiều lần, điểm cao nhất được lưu trên trình duyệt.',
  },
];

export default function HomePage() {
  const courses = getCourseSummaries();
  return (
    <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 p-4 sm:p-6">
      <section className="from-primary to-primary-dark rounded-2xl bg-gradient-to-br p-8 text-white shadow-lg">
        <h1 className="mb-2 text-3xl font-bold">Ôn tập tiếng Trung HSK</h1>
        <p className="opacity-90">Từ vựng, ngữ pháp và bài tập theo giáo trình, có nghe phát âm.</p>
      </section>

      <section className="mt-6" aria-label="Khóa học">
        <h2 className="mb-3 text-xl font-bold">Chọn khóa học</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {courses.map((c) => (
            <li key={c.id}>
              <Link
                href={`/${c.id}`}
                className="border-border hover:border-primary block rounded-xl border bg-white p-5"
              >
                <span className="text-primary text-2xl font-bold">{c.name}</span>
                <span className="text-muted mt-1 block text-sm">{c.description}</span>
                <span className="mt-2 block text-sm">
                  {c.lessons.filter((l) => l.available).length}/{c.lessons.length} bài đã có nội
                  dung
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-3" aria-label="Tính năng">
        {features.map((f) => (
          <div key={f.title} className="border-border rounded-xl border bg-white p-5">
            <div className="mb-2 text-3xl" aria-hidden>
              {f.icon}
            </div>
            <h2 className="mb-1 font-bold">{f.title}</h2>
            <p className="text-muted text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      <aside className="border-gold bg-gold-light mt-6 rounded-xl border-l-4 p-4 text-sm">
        <strong>Mẹo:</strong> mỗi bài gồm 4 bài khóa. Học từ vựng bằng flashcard trước, đọc bài
        khóa, rồi làm bài tập ngữ pháp và bài tập tổng hợp.
      </aside>
    </main>
  );
}
