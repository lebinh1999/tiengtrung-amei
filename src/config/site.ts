export const siteConfig = {
  name: 'TIẾNG TRUNG AMEI',
  shortName: 'AMEI',
  description: 'Nền tảng ôn tập Tiếng Trung HSK: từ vựng, bài tập và thi thử có chấm điểm tự động.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  locale: 'vi_VN',
  themeColor: '#c41e3a',
} as const;
