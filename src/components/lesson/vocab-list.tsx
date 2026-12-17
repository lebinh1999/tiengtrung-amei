import { SpeakButton } from '@/components/ui/speak-button';
import type { VocabWord } from '@/types/lesson';

export function VocabList({ words }: { words: VocabWord[] }) {
  return (
    <ul className="space-y-2">
      {words.map((w) => (
        <li key={w.id} className="border-border rounded-xl border bg-white">
          <details className="group">
            <summary className="flex cursor-pointer items-baseline gap-3 px-4 py-3">
              <span className="text-muted w-6 text-sm">{w.id}</span>
              <span lang="zh-CN" className="text-xl font-semibold">
                {w.hanzi}
              </span>
              <span className="text-gold">{w.pinyin}</span>
              <span className="text-muted text-sm">{w.pos}</span>
              <SpeakButton text={w.hanzi} label="" stopPropagation />
              <span className="ml-auto text-right text-sm">{w.meaning}</span>
            </summary>
            <div className="border-border space-y-2 border-t px-4 py-3 text-sm" lang="zh-CN">
              {w.examples.map((e, i) => (
                <p key={i} className="text-base">
                  {e} <SpeakButton text={e} label="" />
                </p>
              ))}
              {w.notes.length > 0 && (
                <ul className="text-muted list-disc pl-5" lang="vi">
                  {w.notes.map((n, i) => (
                    <li key={i}>{n}</li>
                  ))}
                </ul>
              )}
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}
