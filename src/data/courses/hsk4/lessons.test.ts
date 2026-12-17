import { getLesson, getLessonSummaries } from '@/data/courses';
import { hsk4 } from '@/data/courses/hsk4';

const lessonSummaries = getLessonSummaries(hsk4);

const ids = Array.from({ length: 20 }, (_, i) => i + 1);
const all = ids.map((id) => getLesson(hsk4, id)!);

describe('dữ liệu bài học', () => {
  it('có đủ 20 bài HSK4, bài nào cũng có dữ liệu', () => {
    expect(lessonSummaries.map((l) => l.id)).toEqual(ids);
    expect(lessonSummaries.every((l) => l.available)).toBe(true);
  });

  it.each(ids)('Bài %i: có đủ 4 phần bài khóa, mỗi phần có từ vựng và nội dung bài khóa', (id) => {
    const lesson = getLesson(hsk4, id)!;
    expect(lesson.sections).toHaveLength(4);
    for (const s of lesson.sections) {
      expect(s.vocab.length).toBeGreaterThan(0);
      expect((s.dialogue?.length ?? 0) + (s.passage?.length ?? 0)).toBeGreaterThan(0);
    }
  });

  it.each(ids)('Bài %i: id từ vựng liên tục và từ nào cũng có chữ Hán, pinyin, nghĩa', (id) => {
    const words = getLesson(hsk4, id)!.sections.flatMap((s) => s.vocab);
    expect(words.map((w) => w.id)).toEqual(words.map((_, i) => i + 1));
    for (const w of words) {
      expect(w.hanzi, `từ #${w.id}`).not.toBe('');
      expect(w.pinyin, `${w.hanzi}`).not.toBe('');
      expect(w.meaning, `${w.hanzi}`).not.toBe('');
    }
  });

  it.each(ids)('Bài %i: đáp án trắc nghiệm, chọn từ và đoạn văn hợp lệ', (id) => {
    const lesson = getLesson(hsk4, id)!;
    for (const q of lesson.sections.flatMap((s) => s.comprehension)) {
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(q.options.length);
    }
    for (const wb of lesson.wordBanks) {
      for (const item of wb.items) {
        expect(wb.bank, item.prompt).toContain(item.answer);
        expect(item.prompt.split('___').length - 1, item.prompt).toBe(1);
      }
    }
    const pf = lesson.paragraphFill;
    if (pf) {
      expect(pf.answers).toHaveLength(pf.prompt.length - 1);
      for (const a of pf.answers) expect(a).toBeLessThan(pf.options.length);
    }
  });

  it('không còn ký tự rác từ PDF', () => {
    const text = JSON.stringify(all);
    expect(text).not.toMatch(/[\u0001\u0000]/);
    expect(text).not.toContain('ɑ');
  });
});

describe('id từ vựng trong cùng một bài', () => {
  it.each(lessonSummaries.map((l) => l.id))('Bài %i: id không trùng giữa các phần', (id) => {
    const ids = getLesson(hsk4, id)!.sections.flatMap((s) => s.vocab.map((w) => w.id));
    expect(new Set(ids).size).toBe(ids.length);
  });
});
