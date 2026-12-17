@AGENTS.md

# TIẾNG TRUNG AMEI

Nền tảng ôn tập Tiếng Trung HSK bằng Next.js (App Router) + TypeScript + Tailwind CSS 4. Ngôn ngữ giao tiếp với người dùng: tiếng Việt.

## Mục tiêu

Viết lại bằng Next.js trang mẫu https://tiengtrung-amei-sooty.vercel.app/hsk3-index.html (HTML tĩnh, mỗi bài là một file `hsk3-bt01.html`…`hsk3-bt18.html` nạp bằng iframe).

Trang mẫu gồm:

- Topbar đỏ (`#c41e3a`) và sidebar 280px. Sidebar có nhóm "Ôn tập HSK3" gồm 18 bài, thu gọn/mở ra được.
- Trang chủ có hero, 3 feature card (Ôn tập từ vựng, Luyện bài tập, Kiểm tra trình độ) và một tip box.
- Có nút ☰ trên mobile, và chỗ cho user pill / đăng xuất.
- Màu: primary `#c41e3a`, primary-dark `#a01830`, gold `#d48806`, gold-light `#fff3cd`, bg `#faf6ef`, border `#efe5d5`, text `#2d2a26`.

## Kế hoạch

- Dữ liệu chia theo khóa học: `src/data/courses/<id>/` (JSON/TS), đăng ký trong `src/data/courses/index.ts`. Route: `/` (chọn khóa), `/[course]`, `/[course]/bai/[id]`.
- Thêm khóa mới (vd HSK5): tạo `src/data/courses/hsk5/index.ts` export một `Course` (xem `hsk4/index.ts`), rồi thêm vào mảng `courses`. Sidebar, route, sitemap tự có.
- Component dự kiến: `Sidebar`, `Topbar` (trong `components/layout`), `Flashcard`, `MatchGame`, `FillBlank`, `Quiz` (trong `components/ui`).
- Tiến độ học lưu bằng localStorage. Đăng nhập chưa chốt.
- Triển khai lên Vercel.

## Tiến độ

- Layout (topbar, sidebar 20 bài HSK4, trang chủ) và trang `/[course]/bai/[id]` với 4 tab: Từ vựng, Bài khóa, Ngữ pháp, Bài tập. Có nút 🔊 đọc tiếng Trung bằng Web Speech API (`use-speech`). Tiến độ lưu localStorage (`use-stored-state`), không đăng nhập.
- Dữ liệu cả 20 bài: Bài 1 viết tay trong `bai-01.ts`, Bài 2-20 sinh tự động từ PDF thành `bai-NN.json` (`src/data/courses/hsk4/`). `lessons.test.ts` kiểm tra tính hợp lệ của cả 20 bài.
- Nguồn: `Tài Liệu HSK4-HS/HSK4 PDF/HSK4 Bài N.pdf` (nằm ngoài repo). Bài 1-10 là slide cũ (đáp án tô đỏ `#c00000`), Bài 11-20 là slide mới có nhãn trang và trang đáp án riêng. Trích bằng PyMuPDF; chữ Việt trong PDF hay mất dấu cách ("thịthực") nên đã sửa bằng script + bảng sửa tay.
- Sách scan 新HSK教程4下 (137 trang): ảnh WebP trong `public/sach/hsk4-ha/` (`001.webp`…), mốc trang từng bài ở `src/data/courses/hsk4/books.ts` (`BookSection.lesson`). Hiện thành tab "Sách" trong Bài 11-20 (`components/book/book-reader.tsx`), không có trang sách riêng. PDF gốc ~100MB nằm ngoài repo (GitHub giới hạn 100MB).
- Chưa làm: audio mp3 thật (thư mục `file sách. file nghe thượng` chỉ có giáo trình 4 上, chưa khớp slide), bài nối hình, đặt câu theo tranh (cần ảnh), nét bút.
- Đáp án nghe của Bài 11 do suy ra từ bài khóa (slide không có). Phần ngữ pháp Bài 2-10 trích tự động nên có thể còn thiếu giải thích tiếng Việt.

## Lệnh

`pnpm dev`, `lint`, `typecheck`, `test` (Vitest), `format`, `analyze`, `validate` (lint + typecheck + test + build).

## Quy ước

- Husky: `pre-commit` chạy lint-staged, `commit-msg` chạy commitlint (Conventional Commits, ví dụ `feat: thêm flashcard`), `pre-push` chạy typecheck + test.
- Alias import `@/*` trỏ vào `src/*`. Chuỗi dùng nháy đơn, Prettier có plugin sắp xếp class Tailwind.
- SEO/a11y/bảo mật đã thiết lập: metadata, `robots.ts`, `sitemap.ts`, `manifest.ts`, security headers trong `next.config.ts`, link "Bỏ qua điều hướng" trong layout.
- `@types/node` ở bản 22 vì Vitest yêu cầu. Node dùng bản 22 (`.nvmrc`).
