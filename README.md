# TIẾNG TRUNG AMEI

Nền tảng ôn tập Tiếng Trung HSK, xây dựng bằng Next.js (App Router) + TypeScript + Tailwind CSS.

## Bắt đầu

```bash
nvm use            # Node 22
cp .env.example .env.local
npm install        # tự cài husky hooks qua "prepare"
npm run dev
```

## Scripts

| Lệnh                              | Mô tả                           |
| --------------------------------- | ------------------------------- |
| `npm run lint` / `lint:fix`       | ESLint                          |
| `npm run format` / `format:check` | Prettier                        |
| `npm run typecheck`               | TypeScript                      |
| `npm test` / `test:watch`         | Vitest + Testing Library        |
| `npm run analyze`                 | Phân tích bundle                |
| `npm run validate`                | lint + typecheck + test + build |

## Git hooks (Husky)

- `pre-commit`: lint-staged (ESLint + Prettier trên file đã stage)
- `commit-msg`: commitlint (Conventional Commits, ví dụ `feat: thêm flashcard`)
- `pre-push`: typecheck + test

## Cấu trúc

```
src/
  app/          routes, layout, robots, sitemap, manifest, error/loading/not-found
  components/   layout/ (Sidebar, Topbar) và ui/ (Flashcard, Quiz...)
  config/       cấu hình site
  data/lessons/ dữ liệu bài học (JSON/TS)
  hooks/ lib/ types/
```
