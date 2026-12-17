'use client';

import { useState } from 'react';
import { useStoredState } from '@/hooks/use-stored-state';
import type { ChoiceQuestion } from '@/types/lesson';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export function Quiz({
  questions,
  storageKey,
}: {
  questions: ChoiceQuestion[];
  storageKey: string;
}) {
  const [chosen, setChosen] = useState<(number | null)[]>(() => questions.map(() => null));
  const [checked, setChecked] = useState(false);
  const [best, setBest] = useStoredState<number>(storageKey, -1);

  const score = chosen.filter((c, i) => c === questions[i]?.answer).length;

  const check = () => {
    setChecked(true);
    if (score > best) setBest(score);
  };
  const reset = () => {
    setChosen(questions.map(() => null));
    setChecked(false);
  };

  return (
    <div className="space-y-5">
      {questions.map((q, qi) => (
        <fieldset key={qi} className="border-border rounded-xl border bg-white p-4">
          <legend className="px-1 font-semibold" lang="zh-CN">
            ({qi + 1}) {q.question}
          </legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {q.options.map((opt, oi) => {
              const isChosen = chosen[qi] === oi;
              const isAnswer = q.answer === oi;
              const state = checked
                ? isAnswer
                  ? 'border-green-400 bg-green-50'
                  : isChosen
                    ? 'border-red-400 bg-red-50'
                    : 'border-border'
                : isChosen
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary';
              return (
                <label
                  key={oi}
                  lang="zh-CN"
                  className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 ${state}`}
                >
                  <input
                    type="radio"
                    name={`${storageKey}-${qi}`}
                    checked={isChosen}
                    disabled={checked}
                    onChange={() => setChosen((c) => c.map((v, i) => (i === qi ? oi : v)))}
                    className="accent-primary"
                  />
                  <span className="font-semibold">{LETTERS[oi]}.</span> {opt}
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}
      <div className="flex items-center gap-3">
        {checked ? (
          <>
            <p role="status" className="font-semibold">
              Kết quả: {score}/{questions.length}
            </p>
            <button type="button" onClick={reset} className="btn-outline">
              Làm lại
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={check}
            disabled={chosen.some((c) => c === null)}
            className="btn-primary disabled:opacity-50"
          >
            Chấm điểm
          </button>
        )}
        {best >= 0 && <span className="text-muted text-sm">Điểm cao nhất: {best}</span>}
      </div>
    </div>
  );
}
