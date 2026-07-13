import type { Locale } from '@/i18n/routing';

type ClubFacilitiesSectionCopy = {
  title: string;
  description: string;
};

export const CLUB_FACILITIES_SECTION_COPY: Record<
  Locale,
  ClubFacilitiesSectionCopy
> = {
  vi: {
    title: 'NHỮNG TIỆN ÍCH HÀNG ĐẦU',
    description:
      'Tiện ích tại CITIGYM được bố trí khoa học, phù hợp với nhu cầu luyện tập đa dạng của hội viên. Không gian tập luyện rộng rãi được chia thành nhiều khu vực chức năng riêng biệt, kết hợp cùng trang thiết bị hiện đại và các tiện nghi hỗ trợ để tạo nên môi trường luyện tập chuyên nghiệp, thoải mái.',
  },
  en: {
    title: 'PREMIUM FACILITIES',
    description:
      'CITIGYM facilities are thoughtfully arranged for a wide variety of training needs. Spacious workout areas are divided into dedicated functional zones and supported by modern equipment and convenient amenities, creating a professional and comfortable training environment.',
  },
};
