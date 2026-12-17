import type { Book } from '@/types/lesson';

const starts = [5, 17, 29, 42, 54, 66, 78, 90, 103, 115];
const titles = [
  '活到老学到老',
  '幸福的家庭',
  '美好的日子',
  '合适才买',
  '我去应聘了',
  '计划赶不上变化',
  '运动让我更健康',
  '科技改变生活',
  '他们都很棒',
  '看不完也读不完',
];

/** 新HSK教程4下: bản scan 137 trang (ảnh WebP trong `public/sach/hsk4-ha/`). */
export const hsk4Ha: Book = {
  id: 'ha',
  title: '新HSK教程4下',
  imageDir: '/sach/hsk4-ha',
  pageCount: 137,
  sections: [
    ...starts.map((start, i) => ({
      lesson: 11 + i,
      label: `Bài ${11 + i} · ${titles[i]}`,
      start,
      end: (starts[i + 1] ?? 127) - 1,
    })),
  ],
};
