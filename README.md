# TIẾNG TRUNG AMEI

Nền tảng ôn tập Tiếng Trung HSK, xây dựng bằng Next.js (App Router) + TypeScript + Tailwind CSS.

## Bắt đầu

```bash
nvm use            # Node 22
cp .env.example .env.local
pnpm install      # tự cài husky hooks qua "prepare"
pnpm dev
```

## Scripts

| Lệnh                           | Mô tả                           |
| ------------------------------ | ------------------------------- |
| `pnpm lint` / `lint:fix`       | ESLint                          |
| `pnpm format` / `format:check` | Prettier                        |
| `pnpm typecheck`               | TypeScript                      |
| `pnpm test` / `test:watch`     | Vitest + Testing Library        |
| `pnpm analyze`                 | Phân tích bundle                |
| `pnpm validate`                | lint + typecheck + test + build |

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
