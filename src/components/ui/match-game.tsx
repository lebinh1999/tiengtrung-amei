'use client';

import { useMemo, useState } from 'react';
import type { VocabWord } from '@/types/lesson';

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i] as T;
    a[i] = a[j] as T;
    a[j] = tmp;
  }
  return a;
}

/** Ghép chữ Hán với nghĩa tiếng Việt. */
export function MatchGame({ words }: { words: VocabWord[] }) {
  const pool = useMemo(() => words.slice(0, 6), [words]);
  const [meanings, setMeanings] = useState(() => shuffle(pool.map((w) => w.id)));
  const [picked, setPicked] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number | null>(null);

  const byId = (id: number) => pool.find((w) => w.id === id)!;
  const done = matched.length === pool.length;

  const chooseMeaning = (id: number) => {
    if (picked === null || matched.includes(id)) return;
    if (picked === id) {
      setMatched((m) => [...m, id]);
      setPicked(null);
    } else {
      setWrong(id);
      setTimeout(() => setWrong(null), 500);
    }
  };
  const reset = () => {
    setMatched([]);
    setPicked(null);
    setMeanings(shuffle(pool.map((w) => w.id)));
  };

  return (
    <div>
      <p className="text-muted mb-3 text-sm">
        Chọn chữ Hán bên trái, rồi chọn nghĩa tương ứng bên phải.
      </p>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {pool.map((w) => (
            <button
              key={w.id}
              type="button"
              disabled={matched.includes(w.id)}
              onClick={() => setPicked(w.id)}
              lang="zh-CN"
              className={`w-full rounded-lg border px-3 py-2 text-lg ${
                matched.includes(w.id)
                  ? 'border-green-300 bg-green-50 text-green-700'
                  : picked === w.id
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary bg-white'
              }`}
            >
              {w.hanzi}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {meanings.map((id) => (
            <button
              key={id}
              type="button"
              disabled={matched.includes(id)}
              onClick={() => chooseMeaning(id)}
              className={`w-full rounded-lg border px-3 py-2 text-left text-sm ${
                matched.includes(id)
                  ? 'border-green-300 bg-green-50 text-green-700'
                  : wrong === id
                    ? 'border-red-400 bg-red-50'
                    : 'border-border hover:border-primary bg-white'
              }`}
            >
              {byId(id).meaning}
            </button>
          ))}
        </div>
      </div>
      {done && (
        <p role="status" className="mt-4 font-semibold text-green-700">
          🎉 Ghép đúng hết rồi!{' '}
          <button type="button" onClick={reset} className="text-primary underline">
            Chơi lại
          </button>
        </p>
      )}
    </div>
  );
}
