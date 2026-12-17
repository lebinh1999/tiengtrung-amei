/** Một từ vựng trong bài. */
export interface VocabWord {
  id: number;
  hanzi: string;
  pinyin: string;
  /** Loại từ: n., v., adj.... */
  pos: string;
  meaning: string;
  examples: string[];
  notes: string[];
}

export interface DialogueLine {
  speaker?: string;
  text: string;
}

export interface GrammarPoint {
  title: string;
  titleVi: string;
  examples: string[];
  /** Mẫu câu, ví dụ "要是A，就B". */
  pattern: string;
  ruleZh: string;
  ruleVi: string;
}

export interface ChoiceQuestion {
  question: string;
  options: string[];
  /** Chỉ số (0-based) của đáp án đúng. */
  answer: number;
}

/** Câu điền chỗ trống: `prompt` có một hoặc nhiều dấu `___`. */
export interface FillBlankItem {
  prompt: string;
  /** Đáp án gợi ý theo thứ tự các chỗ trống. */
  answers: string[];
}

/** Bài chọn từ trong khung từ để điền vào chỗ trống. */
export interface WordBankExercise {
  title: string;
  titleVi: string;
  bank: string[];
  items: { prompt: string; answer: string }[];
}

export interface QuestionAnswer {
  question: string;
  answer: string;
}

/** Một phần 课文 gồm từ vựng, bài khóa, ngữ pháp và bài tập đi kèm. */
export interface LessonSection {
  id: string;
  title: string;
  titleVi?: string;
  /** Câu dẫn bối cảnh phía trên bài khóa. */
  intro?: string;
  vocab: VocabWord[];
  dialogue?: DialogueLine[];
  passage?: string[];
  grammar: GrammarPoint[];
  grammarFill: FillBlankItem[];
  /** Câu hỏi nghe/hiểu bài khóa. */
  comprehension: ChoiceQuestion[];
  readingQa: QuestionAnswer[];
  retell: string;
}

export interface Lesson {
  id: number;
  title: string;
  titleVi?: string;
  sections: LessonSection[];
  wordBanks: WordBankExercise[];
  paragraphFill?: {
    prompt: string[];
    options: string[];
    answers: number[];
  };
  makeSentences?: { word: string; hint: string; answer: string }[];
  speaking?: { titleVi: string; prompt: string };
  writing?: { titleVi: string; prompt: string };
}

/** Thông tin ngắn dùng cho sidebar và trang chủ. */
export interface LessonSummary {
  id: number;
  title: string;
  titleVi?: string;
  available: boolean;
}

/** Một khóa học (HSK4, HSK5...): tên, tên các bài và nội dung từng bài. */
export interface Course {
  /** Dùng làm đường dẫn URL và tiền tố localStorage, ví dụ "hsk4". */
  id: string;
  name: string;
  description: string;
  /** Tên bài theo thứ tự; bài chưa có dữ liệu vẫn hiện trong sidebar là "Sắp có". */
  titles: string[];
  lessons: Lesson[];
  /** Sách scan (ảnh từng trang) để đọc trên web, nếu có. */
  books?: Book[];
}

export interface CourseSummary {
  id: string;
  name: string;
  description: string;
  lessons: LessonSummary[];
}

export interface BookSection {
  label: string;
  /** Bài tương ứng trong khóa học. */
  lesson: number;
  /** Trang đầu và cuối (tính từ 1). */
  start: number;
  end: number;
}

export interface Book {
  /** Dùng trong URL, ví dụ "ha" cho 4 下. */
  id: string;
  title: string;
  /** Thư mục ảnh trong `public/`, file tên `001.webp`, `002.webp`… */
  imageDir: string;
  pageCount: number;
  sections: BookSection[];
}
