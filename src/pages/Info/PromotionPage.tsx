import { Fragment, useState } from 'react';
import { AboutKvSection } from '../About/AboutKvSection';
import type { SubMenuPageProps } from '../About/BrandStoryPage';
import './PromotionPage.css';

type PromotionStatusId = 'all' | 'ongoing' | 'ended';

interface PromotionStatusTab {
  id: PromotionStatusId;
  label: string;
}

const PROMOTION_TABS: readonly PromotionStatusTab[] = [
  { id: 'all', label: '전체' },
  { id: 'ongoing', label: '진행중' },
  { id: 'ended', label: '마감' },
];

interface PromotionItem {
  id: string;
  status: Exclude<PromotionStatusId, 'all'>;
  imageSrc: string;
  imageAlt: string;
  tag: string;
  title: string;
  descriptionLines: readonly string[];
  mobileDescriptionLines?: readonly string[];
  period: string;
}

const PROMOTIONS: readonly PromotionItem[] = [
  {
    id: 'promotion-01',
    status: 'ongoing',
    imageSrc: '/images/promotion-01.jpg',
    imageAlt: '생일·기념일 투숙객 서비스',
    tag: '#COUPON',
    title: '생일·기념일 투숙객 서비스',
    descriptionLines: [
      '생일이나 기념일이 포함된 달에 방문하시는 투숙객께 무료 레이트',
      '체크아웃과 수제 디저트 플레이트를 제공합니다.',
    ],
    mobileDescriptionLines: [
      '생일이나 기념일이 포함된 달에 방문하시는 투숙객께 무료',
      '레이트 체크아웃과 수제 디저트 플레이트를 제공합니다.',
    ],
    period: '2026.12.03 - 상시운영',
  },
  {
    id: 'promotion-02',
    status: 'ongoing',
    imageSrc: '/images/promotion-02.jpg',
    imageAlt: '얼리버드 30일 전 사전 예약 15% 우대',
    tag: '#EVENT',
    title: '얼리버드 30일 전 사전 예약 15% 우대',
    descriptionLines: [
      '체크인 기준 30일 전 미리 휴식을 계획하시는',
      '분들을 위해 전 객실 요금 15% 할인 혜택을 제공합니다.',
    ],
    mobileDescriptionLines: [
      '체크인 기준 30일 전 미리 휴식을 계획하시는 분들을',
      '위해 전 객실 요금 15% 할인 혜택을 제공합니다.',
    ],
    period: '2026.12.03 - 2027.04.30',
  },
  {
    id: 'promotion-03',
    status: 'ended',
    imageSrc: '/images/promotion-03.jpg',
    imageAlt: '공식 홈페이지 예약 한정 와인 & 다과 증정',
    tag: '#홈페이지 예약 이벤트',
    title: '공식 홈페이지 예약 한정 와인 & 다과 증정',
    descriptionLines: [
      '공식 홈페이지를 통해 직접 예약하신 모든 투숙객께 객실 내',
      '미니바 무료 이용 및 웰컴 와인 1병을 선물합니다.',
    ],
    mobileDescriptionLines: [
      '공식 홈페이지를 통해 직접 예약하신 모든 투숙객께',
      '객실 내 미니바 무료 이용 및 웰컴 와인 1병을 선물합니다.',
    ],
    period: '2026.01.01 - 2026.12.01',
  },
  {
    id: 'promotion-04',
    status: 'ongoing',
    imageSrc: '/images/promotion-04.jpg',
    imageAlt: '카카오톡 채널 추가 3만 원 즉시 할인',
    tag: '#EVENT',
    title: '카카오톡 채널 추가 3만 원 즉시 할인',
    descriptionLines: [
      '테메노스 공식 카카오톡 채널을 추가하시면 객실 예약 시',
      '바로 적용 가능한 3만 원 할인 쿠폰 코드를 발급해 드립니다.',
    ],
    mobileDescriptionLines: [
      '테메노스 공식 카카오톡 채널을 추가하시면 객실 예약 시',
      '바로 적용 가능한 3만원 할인 쿠폰 코드를 발급해드립니다.',
    ],
    period: '2026.12.03 - 2026.12.31',
  },
  {
    id: 'promotion-05',
    status: 'ongoing',
    imageSrc: '/images/promotion-05.jpg',
    imageAlt: 'Christmas Special Cake',
    tag: '#MAIN CELLAR',
    title: 'Christmas Special Cake',
    descriptionLines: [
      '크리스마스의 설렘을 담아 테메노스가 특별한 홀리데이 케이크를',
      '선보입니다. 소중한 사람과 함께 달콤한 순간을 나눠보세요.',
    ],
    mobileDescriptionLines: [
      '크리스마스의 설렘을 담아 테메노스가 특별한 홀리데이',
      '케이크를 선보입니다. 소중한 사람과 함께 달콤한 순간을',
      '나눠보세요.',
    ],
    period: '2026.12.03 - 2026.12.26',
  },
  {
    id: 'promotion-06',
    status: 'ongoing',
    imageSrc: '/images/promotion-06.jpg',
    imageAlt: '주중 재방문 프로모션',
    tag: '#EVENT',
    title: '주중 재방문 프로모션',
    descriptionLines: [
      '재방문 횟수에 따라 레이트 체크아웃부터 객실 업그레이드까지,',
      '방문할 때마다 더 풍성해지는 혜택을 누려보세요.',
    ],
    mobileDescriptionLines: [
      '재방문 횟수에 따라 레이트 체크아웃부터, 객실 업그레이드까지,',
      '방문할 때마다 더 풍성해지는 혜택을 누려보세요.',
    ],
    period: '2026.12.03 - 2027.12.03',
  },
  {
    id: 'promotion-07',
    status: 'ongoing',
    imageSrc: '/images/promotion-07.jpg',
    imageAlt: 'The CELLAR Joyful Holiday',
    tag: '#BOTANICA',
    title: 'The CELLAR Joyful Holiday',
    descriptionLines: [
      '특별한 연말을 위한 조이풀 홀리데이 코스를 만나보세요.',
      '소중한 사람들과 따뜻한 연말의 순간을 완성해 보세요.',
    ],
    period: '2026.12.03 - 2027.01.10',
  },
  {
    id: 'promotion-08',
    status: 'ongoing',
    imageSrc: '/images/promotion-08.jpg',
    imageAlt: '첫 투숙 웰컴 기프트 & 10% 쿠폰',
    tag: '#EVENT',
    title: '첫 투숙 웰컴 기프트 & 10% 쿠폰',
    descriptionLines: [
      '첫 투숙 시 사용 가능한 10% 할인 쿠폰과 자연 유래 어메니티',
      '키트를 제공해 편안한 첫 만남을 준비합니다.',
    ],
    mobileDescriptionLines: [
      '첫 투숙 시 사용 가능한 10% 할인 쿠폰과 자연 유래 어메니티',
      '키트를 제공해 편안한 첫 만남을 준비합니다.',
    ],
    period: '2026.12.03 - 2027.12.31',
  },
  {
    id: 'promotion-09',
    status: 'ongoing',
    imageSrc: '/images/promotion-09.jpg',
    imageAlt: '새해 연박 스테이 숙박 요금 할인',
    tag: '#EVENT',
    title: '새해 연박 스테이 숙박 요금 할인',
    descriptionLines: [
      '2박 이상 연박 투숙 시 1박당 2만 원 할인 혜택을 제공합니다.',
      '길어진 휴식과 함께 더욱 여유로운 시간을 누려보세요.',
    ],
    period: '2027.01.01 - 2027.02.01',
  },
  {
    id: 'promotion-10',
    status: 'ongoing',
    imageSrc: '/images/promotion-10.jpg',
    imageAlt: '겨울·설 연휴 패밀리 케어 패키지',
    tag: '#EVENT',
    title: '겨울·설 연휴 패밀리 케어 패키지',
    descriptionLines: [
      '연휴 기간 가족 동반 고객께 객실 여건에 맞춘 체크인·체크아웃',
      '시간 안내와 식사·라운지 좌석 우선 배정 혜택을 지원합니다',
    ],
    period: '2027.02.01 - 2027.02.12',
  },
];

export function PromotionPage(_props: SubMenuPageProps) {
  const [activeTab, setActiveTab] = useState<PromotionStatusId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visiblePromotions = PROMOTIONS.filter((promo) => {
    if (activeTab !== 'all' && promo.status !== activeTab) return false;
    if (!normalizedQuery) return true;
    return (
      promo.title.toLowerCase().includes(normalizedQuery) ||
      promo.tag.toLowerCase().includes(normalizedQuery) ||
      promo.descriptionLines.join(' ').toLowerCase().includes(normalizedQuery) ||
      promo.period.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <main className="promotion-page">
      <AboutKvSection
        title="PROMOTION"
        imageSrc="/images/info-kv.jpg"
        imageAlt="TEMENOS Promotion 키비주얼"
        scrollShrink={false}
      />

      <section className="promotion-section" aria-label="프로모션">
        <p className="promotion-section__heading">
          시즌별 다채롭게 준비한 테메노스의 프로모션을 만나보세요.
        </p>

        <div
          className="promotion-tabs"
          role="tablist"
          aria-label="프로모션 상태"
        >
          {PROMOTION_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`promotion-tabs__btn ${
                  isSelected ? 'promotion-tabs__btn--active' : ''
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <form
          className="promotion-search"
          role="search"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="search"
            className="promotion-search__input"
            placeholder="검색어를 입력해주세요."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="프로모션 검색"
          />
          <button
            type="submit"
            className="promotion-search__submit"
            aria-label="검색"
          >
            <img
              src="/icons/search-icon.svg"
              alt=""
              aria-hidden="true"
              className="promotion-search__icon"
            />
          </button>
        </form>

        {visiblePromotions.length > 0 ? (
          <div className="promotion-grid">
            {visiblePromotions.map((promo) => {
              const isEnded = promo.status === 'ended';
              const mobileDescriptionLines = promo.mobileDescriptionLines;
              return (
                <article
                  key={promo.id}
                  className={`promotion-card ${
                    isEnded ? 'promotion-card--ended' : ''
                  }`}
                >
                  <div className="promotion-card__media">
                    <img
                      src={promo.imageSrc}
                      alt={promo.imageAlt}
                      className="promotion-card__img"
                    />
                    {isEnded && (
                      <div className="promotion-card__overlay">
                        <span className="promotion-card__overlay-text">
                          본 이벤트는 <strong>마감</strong>되었습니다.
                        </span>
                      </div>
                    )}
                  </div>
                  <p className="promotion-card__tag">{promo.tag}</p>
                  <h2 className="promotion-card__title">{promo.title}</h2>
                  <p
                    className={`promotion-card__desc ${
                      mobileDescriptionLines
                        ? 'promotion-card__desc--desktop'
                        : ''
                    }`}
                  >
                    {promo.descriptionLines.map((line, index) => (
                      <Fragment key={`${promo.id}-desc-${index}`}>
                        {line}
                        {index < promo.descriptionLines.length - 1 && <br />}
                      </Fragment>
                    ))}
                  </p>
                  {mobileDescriptionLines && (
                    <p className="promotion-card__desc promotion-card__desc--mobile">
                      {mobileDescriptionLines.map((line, index) => (
                        <Fragment key={`${promo.id}-mobile-desc-${index}`}>
                          {line}
                          {index < mobileDescriptionLines.length - 1 && (
                            <br />
                          )}
                        </Fragment>
                      ))}
                    </p>
                  )}
                  <p className="promotion-card__period">{promo.period}</p>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="promotion-empty">
            {normalizedQuery
              ? '검색 결과가 없습니다.'
              : '등록된 프로모션이 없습니다.'}
          </p>
        )}
      </section>
    </main>
  );
}
