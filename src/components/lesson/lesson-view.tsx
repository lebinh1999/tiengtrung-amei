'use client';

import { useState } from 'react';
import { VocabList } from '@/components/lesson/vocab-list';
import { Reveal } from '@/components/lesson/reveal';
import { Flashcard } from '@/components/ui/flashcard';
import { MatchGame } from '@/components/ui/match-game';
import { Quiz } from '@/components/ui/quiz';
import { SpeakButton } from '@/components/ui/speak-button';
import { FillBlank } from '@/components/ui/fill-blank';
import { WordBank } from '@/components/ui/word-bank-exercise';
import { ParagraphFill } from '@/components/ui/paragraph-fill';
import { BookPages } from '@/components/book/book-reader';
import type { Book, BookSection, Lesson, LessonSection } from '@/types/lesson';

const TABS = [
  { id: 'vocab', label: 'Từ vựng' },
  { id: 'text', label: 'Bài khóa' },
  { id: 'grammar', label: 'Ngữ pháp' },
  { id: 'practice', label: 'Bài tập' },
] as const;
type TabId = (typeof TABS)[number]['id'] | 'book';

function SectionPicker({
  sections,
  value,
  onChange,
  allLabel,
}: {
  sections: LessonSection[];
  /** Chỉ số phần đang chọn; -1 là "cả bài" (khi có `allLabel`). */
  value: number;
  onChange: (i: number) => void;
  allLabel?: string;
}) {
  return (
    <div role="group" aria-label="Chọn phần bài khóa" className="mb-5 flex flex-wrap gap-2">
      {allLabel && (
        <button
          type="button"
          aria-pressed={value === -1}
          onClick={() => onChange(-1)}
          className={value === -1 ? 'btn-primary' : 'btn-outline'}
        >
          {allLabel}
        </button>
      )}
      {sections.map((s, i) => (
        <button
          key={s.id}
          type="button"
          aria-pressed={value === i}
          onClick={() => onChange(i)}
          className={value === i ? 'btn-primary' : 'btn-outline'}
        >
          <span lang="zh-CN">{s.title}</span>
          {s.titleVi && <> · {s.titleVi}</>}
        </button>
      ))}
    </div>
  );
}

function fullText(section: LessonSection): string[] {
  return [
    ...(section.dialogue?.map((l) => l.text.replace(/[（(][^）)]*[）)]/g, '')) ?? []),
    ...(section.passage ?? []),
  ];
}

function H({ children }: { children: React.ReactNode }) {
  return <h3 className="text-primary mt-8 mb-3 text-lg font-bold first:mt-0">{children}</h3>;
}

export function LessonView({
  courseId,
  lesson,
  bookPages,
}: {
  courseId: string;
  lesson: Lesson;
  bookPages?: { book: Book; section: BookSection };
}) {
  const [tab, setTab] = useState<TabId>('vocab');
  // -1 = xem từ vựng của cả bài (tab Từ vựng); các tab khác luôn theo từng phần bài khóa.
  const [si, setSi] = useState(-1);
  const section = lesson.sections[Math.max(si, 0)] ?? lesson.sections[0];
  if (!section) return null;
  const allVocab = lesson.sections.flatMap((s) => s.vocab);
  const vocabWords = tab === 'vocab' && si === -1 ? allVocab : section.vocab;
  const key = (name: string) => `amei:${courseId}:b${lesson.id}:${section.id}:${name}`;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Nội dung bài học"
        className="border-border mb-6 flex gap-1 border-b"
      >
        {[...TABS, ...(bookPages ? [{ id: 'book' as const, label: 'Sách' }] : [])].map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls="lesson-panel"
            onClick={() => setTab(t.id)}
            className={`-mb-px border-b-2 px-4 py-2 font-semibold ${
              tab === t.id
                ? 'border-primary text-primary'
                : 'text-muted hover:text-foreground border-transparent'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div id="lesson-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
        {tab !== 'practice' && tab !== 'book' && (
          <SectionPicker
            sections={lesson.sections}
            value={tab === 'vocab' ? si : Math.max(si, 0)}
            onChange={setSi}
            allLabel={tab === 'vocab' ? `Cả bài (${allVocab.length} từ)` : undefined}
          />
        )}

        {tab === 'book' && bookPages && (
          <BookPages
            book={bookPages.book}
            section={bookPages.section}
            storageKey={`amei:${courseId}:b${lesson.id}:book`}
          />
        )}

        {tab === 'vocab' && (
          <div>
            <H>Flashcard</H>
            <Flashcard
              key={si}
              words={vocabWords}
              storageKey={`amei:${courseId}:b${lesson.id}:known`}
            />
            <H>Ghép từ</H>
            <MatchGame key={si} words={vocabWords} />
            <H>Danh sách từ vựng ({vocabWords.length} từ)</H>
            <VocabList words={vocabWords} />
          </div>
        )}

        {tab === 'text' && (
          <div lang="zh-CN">
            <H>{section.title} · Bài khóa</H>
            <div className="mb-3">
              <SpeakButton
                text={fullText(section)}
                label="Nghe cả bài khóa"
                className="border-primary border"
              />
            </div>
            {section.intro && (
              <p className="text-muted mb-2 italic" lang="zh-CN">
                {section.intro}
              </p>
            )}
            <div className="border-border space-y-3 rounded-xl border bg-white p-5 text-lg leading-9">
              {section.dialogue?.map((l, i) => (
                <p key={i}>
                  {l.speaker && <span className="text-primary font-semibold">{l.speaker}：</span>}
                  {l.text} <SpeakButton text={l.text} label="" />
                </p>
              ))}
              {section.passage?.map((p, i) => (
                <p key={i} className="indent-8">
                  {p} <SpeakButton text={p} label="" />
                </p>
              ))}
            </div>
            {section.comprehension.length > 0 && (
              <>
                <H>Nghe/đọc và chọn đáp án đúng</H>
                <p className="text-muted mb-3 text-sm" lang="vi">
                  Bấm nghe bài khóa, rồi chọn đáp án đúng.
                </p>
                <div className="mb-3">
                  <SpeakButton
                    text={fullText(section)}
                    label="Nghe bài khóa"
                    className="border-primary border"
                  />
                </div>
                <Quiz key={section.id} questions={section.comprehension} storageKey={key('quiz')} />
              </>
            )}
            {section.readingQa.length > 0 && <H>Đọc bài khóa rồi trả lời câu hỏi</H>}
            <ol className="space-y-3">
              {section.readingQa.map((qa, i) => (
                <li key={i} className="border-border rounded-xl border bg-white p-4">
                  <p className="mb-1 font-semibold">
                    ({i + 1}) {qa.question}
                  </p>
                  {qa.answer && <Reveal label="Xem đáp án">{qa.answer}</Reveal>}
                </li>
              ))}
            </ol>
            {section.retell && (
              <>
                <H>Kể lại bài khóa theo gợi ý</H>
                <p className="bg-gold-light rounded-xl p-4 leading-8">{section.retell}</p>
              </>
            )}
          </div>
        )}

        {tab === 'grammar' && (
          <div lang="zh-CN">
            {section.grammar.length === 0 && (
              <p className="text-muted" lang="vi">
                Phần này chưa có điểm ngữ pháp.
              </p>
            )}
            {section.grammar.map((g, gi) => (
              <div key={gi}>
                <H>{g.title}</H>
                {g.titleVi && (
                  <p className="text-muted mb-3 text-sm" lang="vi">
                    {g.titleVi}
                  </p>
                )}
                {(g.pattern || g.ruleZh || g.ruleVi) && (
                  <div className="border-gold bg-gold-light mb-4 rounded-xl border p-4">
                    {g.pattern && <p className="text-xl font-bold">{g.pattern}</p>}
                    {g.ruleZh && <p className="mt-2">{g.ruleZh}</p>}
                    {g.ruleVi && (
                      <p className="text-muted mt-1 text-sm" lang="vi">
                        {g.ruleVi}
                      </p>
                    )}
                  </div>
                )}
                {g.examples.length > 0 && (
                  <ul className="border-border mb-6 space-y-2 rounded-xl border bg-white p-4 text-lg">
                    {g.examples.map((e, i) => (
                      <li key={i}>
                        {e} <SpeakButton text={e} label="" />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            {section.grammarFill.length > 0 && (
              <>
                <H>Hoàn thành các đoạn hội thoại</H>
                <FillBlank key={section.id} items={section.grammarFill} />
              </>
            )}
          </div>
        )}

        {tab === 'practice' && (
          <div lang="zh-CN">
            {lesson.wordBanks.map((wb, i) => (
              <div key={i}>
                <H>
                  {wb.title} <span className="text-muted text-sm font-normal">{wb.titleVi}</span>
                </H>
                <WordBank exercise={wb} />
              </div>
            ))}
            {lesson.paragraphFill && (
              <>
                <H>选择合适的内容完成短文</H>
                <ParagraphFill data={lesson.paragraphFill} />
              </>
            )}
            {lesson.makeSentences && (
              <>
                <H>Dùng từ đã cho để đặt câu</H>
                <ul className="space-y-3">
                  {lesson.makeSentences.map((m) => (
                    <li key={m.word} className="border-border rounded-xl border bg-white p-4">
                      <p className="mb-1 text-lg font-semibold">{m.word}</p>
                      <Reveal label="Xem câu mẫu">{m.answer}</Reveal>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {lesson.speaking && (
              <>
                <H>{lesson.speaking.titleVi}</H>
                <p className="bg-gold-light rounded-xl p-4" lang="vi">
                  {lesson.speaking.prompt}
                </p>
              </>
            )}
            {lesson.writing && (
              <>
                <H>{lesson.writing.titleVi}</H>
                <p className="bg-gold-light rounded-xl p-4" lang="vi">
                  {lesson.writing.prompt}
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
