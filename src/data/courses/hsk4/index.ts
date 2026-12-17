import type { Course, Lesson } from '@/types/lesson';
import { bai01 } from './bai-01';
import { hsk4Ha } from './books';
import bai02Json from './bai-02.json';
import bai03Json from './bai-03.json';
import bai04Json from './bai-04.json';
import bai05Json from './bai-05.json';
import bai06Json from './bai-06.json';
import bai07Json from './bai-07.json';
import bai08Json from './bai-08.json';
import bai09Json from './bai-09.json';
import bai10Json from './bai-10.json';
import bai11Json from './bai-11.json';
import bai12Json from './bai-12.json';
import bai13Json from './bai-13.json';
import bai14Json from './bai-14.json';
import bai15Json from './bai-15.json';
import bai16Json from './bai-16.json';
import bai17Json from './bai-17.json';
import bai18Json from './bai-18.json';
import bai19Json from './bai-19.json';
import bai20Json from './bai-20.json';

/** Tên 20 bài HSK4 (lấy từ trang bìa của từng file PDF). */
const titles = [
  '我们来中国学习了',
  '租到了合适的房子',
  '手机扫一下',
  '很高兴能帮到你',
  '“不怕辣”和“怕不辣”',
  '我陪你去看病',
  '在工作中学习',
  '该放松时就放松',
  '遇见你，刚刚好',
  '南方不懂北方的冷',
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

const lessons: Lesson[] = [
  bai01,
  bai02Json as unknown as Lesson,
  bai03Json as unknown as Lesson,
  bai04Json as unknown as Lesson,
  bai05Json as unknown as Lesson,
  bai06Json as unknown as Lesson,
  bai07Json as unknown as Lesson,
  bai08Json as unknown as Lesson,
  bai09Json as unknown as Lesson,
  bai10Json as unknown as Lesson,
  bai11Json as unknown as Lesson,
  bai12Json as unknown as Lesson,
  bai13Json as unknown as Lesson,
  bai14Json as unknown as Lesson,
  bai15Json as unknown as Lesson,
  bai16Json as unknown as Lesson,
  bai17Json as unknown as Lesson,
  bai18Json as unknown as Lesson,
  bai19Json as unknown as Lesson,
  bai20Json as unknown as Lesson,
];

export const hsk4: Course = {
  id: 'hsk4',
  name: 'HSK4',
  description: 'Giáo trình 新HSK教程4 · 20 bài',
  titles,
  lessons,
  books: [hsk4Ha],
};
