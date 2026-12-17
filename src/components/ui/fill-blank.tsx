'use client';

import { useState } from 'react';
import { BlankText } from '@/components/ui/blank-text';
import type { FillBlankItem } from '@/types/lesson';

const normalize = (s: string) => s.replace(/[\s，。,.！!？?]/g, '');

/** Tự điền vào chỗ trống, so sánh với đáp án gợi ý. */
export function FillBlank({ items }: { items: FillBlankItem[] }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [shown, setShown] = useState<Record<number, boolean>>({});

  return (
    <ol className="space-y-4">
      {items.map((item, i) => {
        const open = shown[i];
        return (
          <li key={i} className="border-border rounded-xl border bg-white p-4" lang="zh-CN">
            <BlankText
              text={item.prompt}
              render={(b) => {
                const v = values[`${i}-${b}`] ?? '';
                const ok = open && normalize(v) === normalize(item.answers[b] ?? '');
                return (
                  <input
                    aria-label={`Câu ${i + 1}, chỗ trống ${b + 1}`}
                    value={v}
                    onChange={(e) => setValues((s) => ({ ...s, [`${i}-${b}`]: e.target.value }))}
                    className={`mx-1 w-48 max-w-full border-b-2 bg-transparent px-1 text-center outline-none ${
                      open ? (ok ? 'border-green-500' : 'border-red-400') : 'border-gold'
                    }`}
                  />
                );
              }}
            />
            <button
              type="button"
              onClick={() => setShown((s) => ({ ...s, [i]: !s[i] }))}
              className="text-primary mt-1 text-sm underline"
            >
              {open ? 'Ẩn đáp án gợi ý' : 'Xem đáp án gợi ý'}
            </button>
            {open && (
              <p className="mt-1 rounded bg-green-50 px-3 py-1 text-green-800">
                {item.answers.join(' ； ')}
              </p>
            )}
          </li>
        );
      })}
    </ol>
  );
}
