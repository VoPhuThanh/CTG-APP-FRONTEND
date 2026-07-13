import type { Locale } from '@/i18n/routing';

type LocalizedText = Record<Locale, string>;

type LocalizedParagraphs = Record<Locale, readonly string[]>;

export type BeforeAfterItem = {
  id: string;
  title: LocalizedText;
  description: LocalizedParagraphs;
  beforeImageUrl: string;
  afterImageUrl: string;
  beforeAlt: LocalizedText;
  afterAlt: LocalizedText;
};

export const beforeAfterItems: readonly BeforeAfterItem[] = [
  {
    id: 'member-transformation-1',
    title: {
      vi: 'TRƯỚC & SAU',
      en: 'BEFORE & AFTER',
    },
    description: {
      vi: [
        'Tập luyện tại CITIGYM để có cơ hội thay đổi ngoại hình một cách ngoạn mục.',
        'Việc luyện tập đều đặn tại CITIGYM và đúng kỹ thuật, cùng với một chế độ dinh dưỡng hợp lý sẽ giúp cải thiện vóc dáng một cách rõ rệt. Huấn luyện viên của CITIGYM thiết kế chương trình luyện tập dựa trên chỉ số cơ thể, tình trạng sức khỏe và mục tiêu của từng hội viên.',
      ],
      en: [
        'Train at CITIGYM for the opportunity to transform your body dramatically.',
        'Consistent training with proper technique and a balanced nutrition plan can significantly improve your physique. CITIGYM trainers design personalized programs based on body measurements, health conditions, and individual goals.',
      ],
    },
    beforeImageUrl: '/images/before-after/member-1-before.jpg',
    afterImageUrl: '/images/before-after/member-1-after.jpg',
    beforeAlt: {
      vi: 'Hội viên trước khi tập luyện',
      en: 'Member before training',
    },
    afterAlt: {
      vi: 'Hội viên sau khi tập luyện',
      en: 'Member after training',
    },
  },
  {
    id: 'member-transformation-2',
    title: {
      vi: 'THAY ĐỔI MỖI NGÀY',
      en: 'IMPROVE EVERY DAY',
    },
    description: {
      vi: [
        'Mỗi thay đổi lớn đều bắt đầu từ những buổi tập nhỏ nhưng đều đặn.',
        'Với kế hoạch luyện tập phù hợp, sự hướng dẫn của huấn luyện viên và tinh thần kiên trì, hội viên có thể theo dõi sự tiến bộ của mình qua từng giai đoạn.',
      ],
      en: [
        'Every major transformation begins with small but consistent training sessions.',
        'With an appropriate training plan, professional guidance, and persistence, members can track their progress through every stage of their fitness journey.',
      ],
    },
    beforeImageUrl: '/images/before-after/member-2-before.jpg',
    afterImageUrl: '/images/before-after/member-2-after.jpg',
    beforeAlt: {
      vi: 'Hội viên thứ hai trước khi tập luyện',
      en: 'Second member before training',
    },
    afterAlt: {
      vi: 'Hội viên thứ hai sau khi tập luyện',
      en: 'Second member after training',
    },
  },
];

export function getBeforeAfterTitle(
  item: BeforeAfterItem,
  locale: Locale,
): string {
  return item.title[locale];
}

export function getBeforeAfterDescription(
  item: BeforeAfterItem,
  locale: Locale,
): readonly string[] {
  return item.description[locale];
}

export function getBeforeImageAlt(
  item: BeforeAfterItem,
  locale: Locale,
): string {
  return item.beforeAlt[locale];
}

export function getAfterImageAlt(
  item: BeforeAfterItem,
  locale: Locale,
): string {
  return item.afterAlt[locale];
}
