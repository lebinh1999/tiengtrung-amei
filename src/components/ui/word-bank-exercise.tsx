'use client';

import { useState } from 'react';
import { BlankText } from '@/components/ui/blank-text';
import type { WordBankExercise } from '@/types/lesson';

/** Chọn từ trong khung để điền vào chỗ trống. */
export function WordBank({ exercise }: { exercise: WordBankExercise }) {
  const [values, setValues] = useState<string[]>(() => exercise.items.map(() => ''));
  const [checked, setChecked] = useState(false);
  const score = values.filter((v, i) => v === exercise.items[i]?.answer).length;

  return (
    <div>
      <p className="border-gold bg-gold-light mb-4 rounded-lg border px-3 py-2" lang="zh-CN">
        {exercise.bank.map((w, i) => (
          <span key={w} className="mr-4 font-semibold">
            {String.fromCharCode(65 + i)}. {w}
          </span>
        ))}
      </p>
      <ol className="space-y-3">
        {exercise.items.map((item, i) => {
          const ok = values[i] === item.answer;
          return (
            <li key={i} lang="zh-CN" className="border-border rounded-xl border bg-white p-4">
              <BlankText
                text={`(${i + 1}) ${item.prompt}`}
                render={() => (
                  <select
                    aria-label={`Câu ${i + 1}`}
                    value={values[i]}
                    disabled={checked}
                    onChange={(e) =>
                      setValues((v) => v.map((x, j) => (j === i ? e.target.value : x)))
                    }
                    className={`mx-1 rounded border px-2 py-1 ${
                      checked
                        ? ok
                          ? 'border-green-500 bg-green-50'
                          : 'border-red-400 bg-red-50'
                        : 'border-gold'
                    }`}
                  >
                    <option value="">—</option>
                    {exercise.bank.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                )}
              />
              {checked && !ok && <p className="text-sm text-red-600">Đáp án: {item.answer}</p>}
            </li>
          );
        })}
      </ol>
      <div className="mt-4 flex items-center gap-3">
        {checked ? (
          <>
            <p role="status" className="font-semibold">
              Kết quả: {score}/{exercise.items.length}
            </p>
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                setChecked(false);
                setValues(exercise.items.map(() => ''));
              }}
            >
              Làm lại
            </button>
          </>
        ) : (
          <button
            type="button"
            className="btn-primary disabled:opacity-50"
            disabled={values.some((v) => !v)}
            onClick={() => setChecked(true)}
          >
            Chấm điểm
          </button>
        )}
      </div>
    </div>
  );
}
