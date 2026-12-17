'use client';

import { useCallback, useEffect } from 'react';
import { useStoredState } from '@/hooks/use-stored-state';
import type { Book, BookSection } from '@/types/lesson';

const pad = (n: number) => String(n).padStart(3, '0');

/** Các trang scan của một bài trong sách giáo trình (lật trang bằng nút hoặc phím ← →). */
export function BookPages({
  book,
  section,
  storageKey,
}: {
  book: Book;
  section: BookSection;
  storageKey: string;
}) {
  const total = section.end - section.start + 1;
  const [saved, setSaved] = useStoredState<number>(storageKey, 1);
  const index = Math.min(Math.max(saved, 1), total);
  const page = section.start + index - 1;

  const go = useCallback(
    (n: number) => setSaved(Math.min(Math.max(n, 1), total)),
    [setSaved, total],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowLeft') go(index - 1);
      if (e.key === 'ArrowRight') go(index + 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, index]);

  const src = (n: number) => `${book.imageDir}/${pad(n)}.webp`;

  return (
    <div>
      <p className="text-muted mb-3 text-sm">
        Các trang trong sách <span lang="zh-CN">{book.title}</span> của bài này: có thêm hình ảnh,
        hoạt động nhóm và phần học tập tổng kết.
      </p>
      <div className="border-border overflow-hidden rounded-xl border bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element -- ảnh scan tĩnh đã nén sẵn */}
        <img
          key={page}
          src={src(page)}
          alt={`${book.title}, trang ${page}`}
          width={868}
          height={1228}
          className="mx-auto h-auto w-full"
        />
      </div>
      {index < total && <link rel="preload" as="image" href={src(page + 1)} />}
      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          className="btn-outline"
          onClick={() => go(index - 1)}
          disabled={index <= 1}
        >
          ← Trang trước
        </button>
        <span className="text-sm" aria-live="polite">
          Trang {index}/{total}
        </span>
        <button
          type="button"
          className="btn-primary"
          onClick={() => go(index + 1)}
          disabled={index >= total}
        >
          Trang sau →
        </button>
      </div>
      <p className="text-muted mt-2 text-center text-xs">Dùng phím ← → để lật trang.</p>
    </div>
  );
}
