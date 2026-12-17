import type { Lesson, VocabWord } from '@/types/lesson';
import vocabJson from './bai-01.vocab.json';

const vocab = vocabJson as VocabWord[];
const range = (from: number, to: number) => vocab.filter((w) => w.id >= from && w.id <= to);

export const bai01: Lesson = {
  id: 1,
  title: '我们来中国学习了',
  titleVi: 'Chúng ta đến Trung Quốc học tập rồi',
  sections: [
    {
      id: 'khoa-1',
      title: '课文1',
      titleVi: 'Thủ tục nhập học',
      vocab: range(1, 7),
      dialogue: [
        { speaker: '老师', text: '你们好，欢迎来到中国留学！请把护照、签证和入学通知书给我。' },
        { speaker: '陈天中', text: '好的。这是我们的证件和材料。' },
        {
          speaker: '老师',
          text: '（几分钟后。）办好了，这是你们的学生证，下周一开始上课。先试听两周，然后在网上选课。',
        },
        { speaker: '白家月', text: '谢谢老师。' },
        { speaker: '老师', text: '不客气，你们以后有任何问题都可以来找我。' },
      ],
      grammar: [
        {
          title: '指示代词“任何”',
          titleVi: 'Đại từ chỉ định 任何',
          examples: [
            '你们以后有任何问题都可以来找我。',
            '明天我们8点出发，任何人也不能迟到。',
            '学校有任何通知，我都会第一时间告诉你。',
          ],
          pattern: '任何 + N. ……都/也……',
          ruleZh:
            '指示代词“任何”表示“无论什么”的意思，修饰名词时一般不带“的”，后面常有“都”或“也”与之搭配。',
          ruleVi:
            'Đại từ chỉ định “任何” có nghĩa là “bất kỳ; gì cũng”. Khi bổ nghĩa cho danh từ, thường không dùng “的”, và thường theo sau bởi “都” hoặc “也”.',
        },
      ],
      grammarFill: [
        {
          prompt: 'A：听说王老师特别热情？\nB：___。',
          answers: ['任何学生有困难，他都会帮忙'],
        },
        {
          prompt: 'A：外国学生能参加学校运动会吗？\nB：___。',
          answers: ['任何学生都可以参加'],
        },
        {
          prompt: 'A：明天的会议，不会有变化了吧？\nB：___。',
          answers: ['有任何变化，我都会通知你'],
        },
      ],
      comprehension: [
        {
          question: '老师给白家月什么了？',
          options: ['护照', '签证', '学生证', '入学通知书'],
          answer: 2,
        },
        {
          question: '他们什么时候开始上课？',
          options: ['今天', '明天', '下周一', '两周后'],
          answer: 2,
        },
      ],
      readingQa: [
        {
          question: '他们要给老师什么证件和材料？',
          answer: '他们要给老师护照、签证和入学通知书。',
        },
        { question: '他们在哪儿选课？', answer: '他们在网上选课。' },
      ],
      retell:
        '白家月和陈天中来中国......。他们把......给老师，老师给他们办了......。老师告诉他们，下周一......，先......，然后......。以后如果有......，都可以......。',
    },
    {
      id: 'khoa-2',
      title: '课文2',
      titleVi: 'Học bổng và đời sống trong khuôn viên',
      vocab: range(8, 18),
      dialogue: [
        {
          speaker: '陈天中',
          text: '你看，咱们的校园真大！有图书馆、体育馆、超市，还有好几个食堂。',
        },
        { speaker: '白家月', text: '是啊，我觉得学校就像一座小城市，什么都有，方便极了。' },
        { speaker: '陈天中', text: '刚才老师说，咱们可以申请奖学金，你了解过吗？' },
        { speaker: '白家月', text: '我听说过一点儿，好像成绩好、表现好的学生都有机会获得奖学金。' },
        { speaker: '陈天中', text: '那太好了，要是申请到奖学金，就能减轻不少经济压力。' },
        { speaker: '白家月', text: '没错，我们一起加油吧！' },
      ],
      grammar: [
        {
          title: '假设复句“要是……，就……”',
          titleVi: 'Câu phức giả thiết 要是……，就……',
          examples: [
            '要是申请到奖学金，就能减轻不少经济压力。',
            '你要是明天有时间，就跟我一起去爬山吧。',
            '要是她不愿意参加比赛，我们就再问问别人。',
          ],
          pattern: '要是 A，就 B',
          ruleZh: '前一分句提出假设，后一分句表示假设实现后产生的结果。',
          ruleVi:
            'Vế thứ nhất nêu điều kiện giả thiết, còn vế thứ hai nêu kết quả nếu điều kiện đó được đáp ứng.',
        },
      ],
      grammarFill: [
        {
          prompt: 'A：你不开心的时候会做什么？\nB：我要是不开心，___。',
          answers: ['就去操场跑步'],
        },
        {
          prompt: 'A：___，咱们就去看电影。\nB：好啊，没问题。',
          answers: ['要是今天晚上有空'],
        },
        {
          prompt: 'A：谢谢你帮助了我。要是___，___。\nB：不客气。',
          answers: ['没有你的帮助', '我就不能完成这件事'],
        },
      ],
      comprehension: [
        {
          question: '白家月觉得学校怎么样？',
          options: ['不太大', '很安静', '非常不方便', '像座小城市'],
          answer: 3,
        },
        {
          question: '陈天中为什么想申请奖学金？',
          options: ['想提高成绩', '想让家人高兴', '为了减轻经济压力', '为了认识表现好的同学'],
          answer: 2,
        },
      ],
      readingQa: [
        {
          question: '他们的校园里有什么？',
          answer: '他们的校园里有图书馆、体育馆、超市，还有好几个食堂。',
        },
        {
          question: '什么样的学生有机会获得奖学金？',
          answer: '成绩好、表现好的学生都有机会获得奖学金。',
        },
      ],
      retell: '',
    },
    {
      id: 'khoa-3',
      title: '课文3',
      titleVi: 'Du học sinh ở đại học Trung Quốc',
      vocab: range(19, 30),
      passage: [
        '随着中国的发展，越来越多的外国学生来到中国的大学学习。他们可以先上一年的中文课程，然后根据自己的兴趣和需要选择专业。除了读本科课程，他们还可以申请读硕士研究生或者博士研究生。',
        '在大学里，外国学生可以和中国学生一起学习、做研究、参加校园活动。通过这些交流，外国学生能更快地适应中国的大学生活。',
      ],
      grammar: [
        {
          title: '介词“随着”',
          titleVi: 'Giới từ 随着',
          examples: [
            '随着中国的发展，越来越多的外国学生来到中国的大学学习。',
            '随着中文水平的提高，我现在能看懂中文报纸了。',
            '随着小区的环境越来越好，来这里买房子的人也变多了。',
          ],
          pattern: '随着 A，B',
          ruleZh: '介词“随着”后面一般是表示变化的词语或小句，表示一件事是另一件事发生的条件。',
          ruleVi:
            'Giới từ “随着” thường đi sau là cụm từ hoặc mệnh đề chỉ sự thay đổi, biểu thị một sự việc là điều kiện để sự việc khác xảy ra.',
        },
      ],
      grammarFill: [
        { prompt: '随着___，人们越来越关注身体健康。（提高）', answers: ['生活水平的提高'] },
        { prompt: '随着来中国留学的人越来越多，___。（交流）', answers: ['国际交流也越来越多'] },
        { prompt: '随着___，人们都换上了凉快的衣服。（天气）', answers: ['天气越来越热'] },
      ],
      comprehension: [
        {
          question: '外国学生可以根据什么选择专业？',
          options: ['中文水平', '自己的兴趣', '学校的要求', '家人的需要'],
          answer: 1,
        },
        {
          question: '外国学生怎么能更快地适应中国的大学生活？',
          options: ['多上中文课程', '多去图书馆学习', '多研究中国文化', '多跟中国学生交流'],
          answer: 3,
        },
      ],
      readingQa: [
        {
          question: '为什么很多外国学生来中国学习？',
          answer: '随着中国的发展，越来越多的外国学生来到中国的大学学习。',
        },
        {
          question: '除了学习，外国学生还可以和中国学生一起做什么？',
          answer: '外国学生可以和中国学生一起学习、做研究、参加校园活动。',
        },
      ],
      retell:
        '随着......，越来越多的外国学生......。他们可以先......，然后根据自己的兴趣和需要......。除了读......，他们还可以申请读......。在大学里，他们可以和中国学生一起......。通过这些交流，外国学生能......。',
    },
    {
      id: 'khoa-4',
      title: '课文4',
      titleVi: 'Định hướng tương lai',
      vocab: range(31, 40),
      passage: [
        '很多外国学生来中国学习以前，就已经想好了自己的发展方向。有人对经济感兴趣，希望将来在国际公司工作；有人喜欢学医，打算回国后当一名医生；还有人对教育有热情，想要成为一名教师。',
        '陈天中想选择跟经济有关的专业，希望通过学习，了解更多国际贸易方面的知识。安妮以后想做一名中文老师，所以要选择国际中文教育专业。对他们来说，来到中国留学，一方面是为了学习语言和知识，另一方面也是为将来的工作和生活做准备。',
      ],
      grammar: [
        {
          title: '并列复句“一方面……，另一方面……”',
          titleVi: 'Câu phức quan hệ đẳng lập 一方面……，另一方面……',
          examples: [
            '来到中国留学，一方面是为了学习语言和知识，另一方面也是为将来的工作和生活做准备。',
            '他经常在网上买东西，一方面因为便宜，另一方面因为方便。',
            '多做运动一方面能让身体更健康，另一方面也能减轻压力。',
          ],
          pattern: '一方面……，另一方面……',
          ruleZh: '并列复句“一方面……，另一方面……”一般用于说明同时存在的两个方面的原因、情况等。',
          ruleVi:
            'Câu phức đẳng lập “一方面……，另一方面……” thường được dùng để giải thích hai phương diện đồng thời, chẳng hạn nguyên nhân và tình hình.',
        },
      ],
      grammarFill: [
        {
          prompt: '我很喜欢旅游，因为___，___。',
          answers: ['一方面可以看不同的风景', '另一方面可以认识新朋友'],
        },
        {
          prompt: '要想学好中文，___，___。',
          answers: ['一方面要多听多说', '另一方面要多看书多写字'],
        },
        {
          prompt: '我每天骑自行车上下班，___，___。',
          answers: ['一方面可以锻炼身体', '另一方面还能省钱'],
        },
      ],
      comprehension: [
        {
          question: '很多外国学生来中国学习以前，做了什么准备？',
          options: ['学会了中文', '找好了工作', '想好了发展方向', '认识了很多中国朋友'],
          answer: 2,
        },
        {
          question: '安妮以后想做什么？',
          options: ['当医生', '成为老师', '自己开公司', '做国际贸易'],
          answer: 1,
        },
      ],
      readingQa: [
        {
          question: '陈天中想选择什么专业？为什么？',
          answer: '陈天中想选择跟经济有关的专业，希望通过学习，了解更多国际贸易方面的知识。',
        },
        {
          question: '陈天中和安妮来到中国留学是为了什么？',
          answer:
            '对他们来说，来到中国留学，一方面是为了学习语言和知识，另一方面也是为将来的工作和生活做准备。',
        },
      ],
      retell: '',
    },
  ],
  wordBanks: [
    {
      title: '选词填空（1–5）',
      titleVi: 'Chọn từ thích hợp để điền vào chỗ trống',
      bank: ['入学', '签证', '获得', '专业', '食堂'],
      items: [
        { prompt: '她___了三年的奖学金，高兴极了。', answer: '获得' },
        { prompt: '我是2024年___的，学的是国际经济专业。', answer: '入学' },
        { prompt: '我打算考研究生，提高自己的___水平。', answer: '专业' },
        { prompt: '咱们晚上别去___吃饭了，我请你出去吃饭吧。', answer: '食堂' },
        { prompt: '王经理今天下午去办___了，您明天再来找他吧！', answer: '签证' },
      ],
    },
    {
      title: '选词填空（6–10）',
      titleVi: 'Chọn từ thích hợp để điền vào chỗ trống',
      bank: ['加油', '研究', '活动', '任何', '将来'],
      items: [
        {
          prompt: 'A：你___想做什么工作？\nB：我想在国际公司工作，有更多的发展机会。',
          answer: '将来',
        },
        {
          prompt: 'A：你为什么选择这门课程？\nB：因为我想认真___中国的历史和文化。',
          answer: '研究',
        },
        {
          prompt: 'A：今天下午公司有___，我晚点儿回家。\nB：好。大概几点结束？需要我去接你吗？',
          answer: '活动',
        },
        {
          prompt: 'A：你们要去哪儿？\nB：我们要去给参加比赛的同学___，你去吗？',
          answer: '加油',
        },
        {
          prompt:
            'A：你们这次旅游怎么样？\nB：虽然天气不太好，但是和朋友在一起，做___事情都很有意思。',
          answer: '任何',
        },
      ],
    },
  ],
  paragraphFill: {
    prompt: [
      '李雪还有一年就本科毕业了，',
      '。为了准备考试，',
      '，还读了一些新的专业书，希望更多地了解这方面的知识。有时候她学习的时间很长，',
      '，但是她还是坚持每天学习。随着考试的时间越来越近，李雪也更努力地复习，',
      '，在新的学校里继续学习更多知识。',
    ],
    options: [
      '也会觉得有一些压力',
      '她除了复习大学学过的课程',
      '她决定参加硕士研究生考试',
      '希望拿到研究生的入学通知书',
    ],
    answers: [2, 1, 0, 3],
  },
  makeSentences: [
    { word: '申请', hint: 'Đặt câu với từ này', answer: '他正在填写申请表。' },
    { word: '通知', hint: 'Đặt câu với từ này', answer: '墙上贴着一个通知。' },
    { word: '压力', hint: 'Đặt câu với từ này', answer: '工作给他带来很大的压力。' },
  ],
  speaking: {
    titleVi: 'Đóng vai (角色扮演)',
    prompt:
      'Bạn thân của bạn cũng dự định sang Trung Quốc học vào năm sau nhưng vẫn còn nhiều thắc mắc về thủ tục đăng ký, học tập và sinh sống tại Trung Quốc. Trong cuộc gọi video hôm nay, hãy chia sẻ thông tin liên quan dựa trên kinh nghiệm và đưa ra lời khuyên.',
  },
  writing: {
    titleVi: 'Viết (写作)',
    prompt:
      'Trường đại học sắp tổ chức buổi giới thiệu “Du học Trung Quốc”. Để giúp sinh viên quốc tế hiểu hơn về việc học tập và sinh sống tại các trường đại học Trung Quốc, hãy viết bài giới thiệu dựa trên nội dung đã thảo luận, ít nhất 120 chữ.',
  },
};
