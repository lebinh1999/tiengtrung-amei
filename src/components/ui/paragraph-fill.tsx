'use client';

import { useState } from 'react';
import type { Lesson } from '@/types/lesson';

type Props = { data: NonNullable<Lesson['paragraphFill']> };

export function ParagraphFill({ data }: Props) {
  const blanks = data.prompt.length - 1;
  const [values, setValues] = useState<number[]>(() => Array(blanks).fill(-1));
  const [checked, setChecked] = useState(false);
  const score = values.filter((v, i) => v === data.answers[i]).length;

  return (
    <div lang="zh-CN">
      <ul className="bg-gold-light mb-4 rounded-lg px-3 py-2">
        {data.options.map((o, i) => (
          <li key={i}>
            <span className="font-semibold">{String.fromCharCode(65 + i)}.</span> {o}
          </li>
        ))}
      </ul>
      <p className="border-border rounded-xl border bg-white p-4 leading-10">
        {data.prompt.map((part, i) => (
          <span key={i}>
            {part}
            {i < blanks && (
              <select
                aria-label={`Chỗ trống ${i + 1}`}
                value={values[i]}
                disabled={checked}
                onChange={(e) =>
                  setValues((v) => v.map((x, j) => (j === i ? Number(e.target.value) : x)))
                }
                className={`mx-1 rounded border px-2 py-1 ${
                  checked
                    ? values[i] === data.answers[i]
                      ? 'border-green-500 bg-green-50'
                      : 'border-red-400 bg-red-50'
                    : 'border-gold'
                }`}
              >
                <option value={-1}>—</option>
                {data.options.map((_, oi) => (
                  <option key={oi} value={oi}>
                    {String.fromCharCode(65 + oi)}
                  </option>
                ))}
              </select>
            )}
          </span>
        ))}
      </p>
      <div className="mt-4 flex items-center gap-3">
        {checked ? (
          <>
            <p role="status" className="font-semibold">
              Kết quả: {score}/{blanks}
            </p>
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                setChecked(false);
                setValues(Array(blanks).fill(-1));
              }}
            >
              Làm lại
            </button>
          </>
        ) : (
          <button
            type="button"
            className="btn-primary disabled:opacity-50"
            disabled={values.includes(-1)}
            onClick={() => setChecked(true)}
          >
            Chấm điểm
          </button>
        )}
      </div>
    </div>
  );
}
