'use client';

import { useState } from 'react';
import { SpeakButton } from '@/components/ui/speak-button';
import { useStoredState } from '@/hooks/use-stored-state';
import type { VocabWord } from '@/types/lesson';

export function Flashcard({ words, storageKey }: { words: VocabWord[]; storageKey: string }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useStoredState<number[]>(storageKey, []);

  const word = words[Math.min(index, words.length - 1)];
  if (!word) return null;
  const isKnown = known.includes(word.id);

  const go = (delta: number) => {
    setFlipped(false);
    setIndex((i) => (i + delta + words.length) % words.length);
  };
  const toggleKnown = () =>
    setKnown(isKnown ? known.filter((id) => id !== word.id) : [...known, word.id]);

  return (
    <div className="mx-auto max-w-md">
      <p className="text-muted mb-2 text-center text-sm">
        Thẻ {index + 1}/{words.length} · Đã thuộc {words.filter((w) => known.includes(w.id)).length}
        /{words.length}
      </p>
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? 'Lật về mặt chữ Hán' : 'Lật xem nghĩa'}
        className="border-border flex min-h-56 w-full flex-col items-center justify-center rounded-2xl border bg-white p-6 text-center shadow-sm transition hover:shadow-md"
      >
        {flipped ? (
          <>
            <span className="text-primary text-xl font-semibold">{word.meaning}</span>
            <span className="text-muted mt-1 text-sm">{word.pos}</span>
            {word.examples[0] && <span className="mt-4 text-lg">{word.examples[0]}</span>}
          </>
        ) : (
          <>
            <span lang="zh-CN" className="text-6xl font-semibold">
              {word.hanzi}
            </span>
            <span className="text-gold mt-3 text-lg">{word.pinyin}</span>
            <span className="text-muted mt-4 text-xs">Bấm để xem nghĩa</span>
          </>
        )}
      </button>
      <div className="mt-2 flex justify-center gap-2">
        <SpeakButton text={word.hanzi} label="Nghe từ" />
        {word.examples[0] && <SpeakButton text={word.examples[0]} label="Nghe ví dụ" />}
      </div>
      <div className="mt-2 flex items-center justify-between gap-2">
        <button type="button" onClick={() => go(-1)} className="btn-outline">
          ← Trước
        </button>
        <button
          type="button"
          onClick={toggleKnown}
          aria-pressed={isKnown}
          className={isKnown ? 'btn-primary' : 'btn-outline'}
        >
          {isKnown ? '✓ Đã thuộc' : 'Đánh dấu đã thuộc'}
        </button>
        <button type="button" onClick={() => go(1)} className="btn-outline">
          Sau →
        </button>
      </div>
    </div>
  );
}
