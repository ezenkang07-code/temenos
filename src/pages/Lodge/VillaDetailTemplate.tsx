import { Fragment, useEffect, useRef, useState } from 'react';
import { ScheduleDatePicker } from '../../components/ScheduleDatePicker';
import type { SubMenuPageProps } from '../About';
import {
  RESERVE_OPTION_CATEGORIES,
  formatDotDateWithDay,
  formatKoreanDateWithDay,
  formatOptionPrice,
  getNightCount,
  useLodgeReservation,
} from './lodgeReservationStore';
import './ForestVillaPage.css';

export interface VillaDetailSlide {
  id: string;
  imageSrc?: string;
  imageAlt: string;
}

export interface VillaDetailRoomOption {
  id: string;
  name: string;
  meta: string;
  details: readonly string[];
  benefit: string;
  nightlyPrice: number;
  imageSrc: string;
  imageAlt: string;
  imageSlides?: readonly {
    imageSrc: string;
    imageAlt: string;
  }[];
}

export interface VillaDetailPageConfig {
  title: string;
  detailAriaLabel: string;
  sliderAriaLabel: string;
  introTitle: string;
  introBlocks?: readonly VillaIntroBlock[];
  slides: readonly VillaDetailSlide[];
  rooms: readonly VillaDetailRoomOption[];
  roomImageArrowColors: readonly ('main-font-color' | 'bg-color')[];
}

type VillaTabId = 'intro' | 'rooms' | 'guide';

interface VillaIntroBlock {
  id: string;
  imageSrc: string;
  imageAlt: string;
  mediaClass: string;
  lines: readonly string[];
}

interface VillaGuideGroup {
  subtitle: string;
  items: readonly string[];
}

interface VillaGuideItem {
  id: string;
  title: string;
  groups: readonly VillaGuideGroup[];
}

const VILLA_KEYWORDS = [
  '힐링웰니스',
  '자연속몰입',
  '미식여행',
  '하이엔드럭셔리',
] as const;

const VILLA_TABS: readonly {
  id: VillaTabId;
  label: string;
  targetId: string;
}[] = [
  { id: 'intro', label: '스테이 소개', targetId: 'stay-intro' },
  { id: 'rooms', label: '객실 선택', targetId: 'room-select' },
  { id: 'guide', label: '안내사항', targetId: 'stay-guide' },
];

export const DEFAULT_VILLA_INTRO_BLOCKS: readonly VillaIntroBlock[] = [
  {
    id: 'terrace-pool',
    imageSrc: '/images/lodge-forest-img01.jpg',
    imageAlt: '프라이빗 테라스와 지열 온수 풀',
    mediaClass: 'forest-villa-intro__media--1163-444',
    lines: [
      '실내와 자연스럽게 이어지는 프라이빗 테라스에는 사계절 내내 38°C의 온기를 유지하는 친환경 지열 온수 풀과 숲을 마주한',
      '휴식 데크가 마련되어 있습니다. 아침 햇살 아래 물안개가 피어오르는 고요한 유영부터 밤하늘의 별빛 아래 즐기는 따뜻한 입욕까지,',
      '외부의 방해 없는 완벽한 정적 속에서 온전한 쉼표를 누려보세요.',
    ],
  },
  {
    id: 'pine-forest-villa',
    imageSrc: '/images/lodge-forest-img02.jpg',
    imageAlt: '숲 속 독채 빌라 실내 전경',
    mediaClass: 'forest-villa-intro__media--1163-620',
    lines: [
      '짙은 녹음을 품은 잣나무 숲 가장 깊숙한 곳에 자리한 포레스트 빌라는 자연과 공간의 경계를 허문 독채 풀빌라입니다.',
      '천연 잣나무 원목과 부드러운 린넨 소재로 마감한 여유로운 실내에는 전면 통창을 통해 사계절의 빛과 숲의 바람이 고스란히 스며들며,',
      '오직 두 사람만을 위한 고요하고 밀도 높은 휴식을 완성합니다.',
    ],
  },
];

const VILLA_GUIDE_ITEMS: readonly VillaGuideItem[] = [
  {
    id: 'booking-guide',
    title: '예약 안내',
    groups: [
      {
        subtitle: '요금 기준',
        items: [
          '정확한 객실 요금은 일정 선택 후 확인할 수 있습니다.',
          '최대인원을 초과하는 인원은 입실이 불가합니다.',
        ],
      },
      {
        subtitle: '할인 혜택',
        items: [
          '연박으로 예약하면 둘째날부터 5만원 할인 혜택이 제공됩니다.',
          '프로모션 할인은 중복 적용되지 않습니다.',
        ],
      },
    ],
  },
  {
    id: 'usage-guide',
    title: '이용 안내',
    groups: [
      {
        subtitle: '이용 규칙',
        items: [
          '체크인은 오후 4시, 체크아웃은 오전 11시입니다.',
          '다음 게스트를 위한 정갈한 공간 정비를 위해 체크아웃 시간을 꼭 지켜주세요.',
          '모든 공간에서 절대 금연이며, 위반 시 특수청소비가 청구됩니다.',
          '쾌적한 객실 관리를 위해 반려동물은 동반할 수 없으니 예약 전 꼭 확인해 주세요.',
          '최대 인원을 초과한 입실은 불가합니다.',
          '침구나 비품의 심각한 오염, 파손, 분실 시 변상비가 청구됩니다.',
          '사전 협의 없는 상업 촬영(광고, 쇼핑몰, SNS 마켓 등) 및 드론 촬영은 불가하며, 별도 문의가 필요합니다.',
          '미성년자는 보호자(법정대리인) 동행 시에만 투숙할 수 있습니다.',
          '정기 방역을 진행하고 있으나 주변 환경 특성상 벌레가 유입될 수 있으며, 이로 인한 환불은 어렵습니다.',
          '게스트의 부주의 및 안전관리 소홀로 인한 사고는 본인에게 책임이 있습니다.',
          '예약의 확정은 위 안내 사항을 모두 숙지하고 동의하셨음을 의미합니다.',
        ],
      },
      {
        subtitle: '주차',
        items: [
          '객실당 최대 2대까지 무료 주차가 가능하며, 지정된 주차 구역을 이용해 주시기 바랍니다.',
        ],
      },
    ],
  },
  {
    id: 'refund-policy',
    title: '환불 규정',
    groups: [
      {
        subtitle: '숙박권 양도',
        items: [
          '숙박권의 재판매를 비롯하여 양도, 양수, 교환을 금지합니다.',
        ],
      },
      {
        subtitle: '환불 규정',
        items: [
          '이용일 7일 전까지 취소 : 결제 금액의 100% 환불 (수수료 x)',
          '이용일 6일 - 4일 전 취소 : 결제 금액의 80% 환불 (위약금 20%)',
          '이용일 3일 - 2일 전 취소 : 결제 금액의 50% 환불 (위약금 50%)',
          '이용일 1일 전 취소 : 결제 금액의 20% 환불 (위약금 80%)',
          '이용 당일 취소 및 노쇼 (No-Show) : 환불 불가',
        ],
      },
    ],
  },
];

export function createVillaSlides(label: string): readonly VillaDetailSlide[] {
  return [
    {
      id: 'villa-slide-1',
      imageSrc: '/images/forest-villa-main-01.jpg',
      imageAlt: `TEMENOS ${label} 전경 1`,
    },
    { id: 'villa-slide-2', imageAlt: `TEMENOS ${label} 전경 2` },
    { id: 'villa-slide-3', imageAlt: `TEMENOS ${label} 전경 3` },
    { id: 'villa-slide-4', imageAlt: `TEMENOS ${label} 전경 4` },
    { id: 'villa-slide-5', imageAlt: `TEMENOS ${label} 전경 5` },
  ];
}

function formatWon(amount: number, spaced = false): string {
  return `${spaced ? '₩ ' : '₩'}${amount.toLocaleString('ko-KR')}`;
}

function VillaRoomSummaryContent({ room }: { room: VillaDetailRoomOption }) {
  return (
    <span className="forest-villa-room-picker__main">
      <span className="forest-villa-room-picker__thumb">
        <img
          src={room.imageSrc}
          alt={room.imageAlt}
          className="forest-villa-room-picker__img"
        />
      </span>
      <span className="forest-villa-room-picker__texts">
        <span className="forest-villa-room-picker__name">{room.name}</span>
        <span className="forest-villa-room-picker__meta">{room.meta}</span>
      </span>
    </span>
  );
}

interface VillaDetailTemplateProps extends SubMenuPageProps {
  config: VillaDetailPageConfig;
}

export function VillaDetailTemplate({
  config,
  onNavigate,
}: VillaDetailTemplateProps) {
  const [slideState, setSlideState] = useState<{
    activeIndex: number;
    direction: 1 | -1;
  }>({
    activeIndex: 0,
    direction: -1,
  });
  const [activeTab, setActiveTab] = useState<VillaTabId>('intro');
  const [isMobileTabsFixed, setIsMobileTabsFixed] = useState(false);
  const [mobileTabsHeight, setMobileTabsHeight] = useState(0);
  const [isRoomMenuOpen, setIsRoomMenuOpen] = useState(false);
  const [roomImageIndexes, setRoomImageIndexes] = useState<
    Record<string, number>
  >({});
  const {
    checkInDate,
    checkOutDate,
    displayCheckOut,
    adults,
    children,
    selectedRoomId,
    optionQuantities,
    setDates,
    setAdults,
    setChildren,
    setSelectedRoomId,
    updateOptionQuantity,
  } = useLodgeReservation();
  const [openPopover, setOpenPopover] = useState<'schedule' | 'guests' | null>(
    null,
  );
  const [openGuideIds, setOpenGuideIds] = useState<Record<string, boolean>>({});
  const [openOptionId, setOpenOptionId] = useState<string | null>('dining');
  const bookingBarRef = useRef<HTMLDivElement | null>(null);
  const sliderViewportRef = useRef<HTMLDivElement | null>(null);
  const tabsWrapRef = useRef<HTMLDivElement | null>(null);
  const tabsBarRef = useRef<HTMLDivElement | null>(null);
  const activeIndex = slideState.activeIndex;
  const selectedRoom =
    config.rooms.find((room) => room.id === selectedRoomId) ?? config.rooms[0];
  const otherRooms = config.rooms.filter(
    (room) => room.id !== selectedRoom.id,
  );
  const nights = getNightCount(checkInDate, displayCheckOut);
  const optionsFeeTotal = RESERVE_OPTION_CATEGORIES.reduce(
    (sum, category) =>
      sum +
      category.items.reduce(
        (catSum, item) =>
          catSum +
          item.variants.reduce(
            (varSum, variant) =>
              varSum + variant.price * (optionQuantities[variant.id] ?? 0),
            0,
          ),
        0,
      ),
    0,
  );
  const totalPrice = selectedRoom.nightlyPrice * nights + optionsFeeTotal;
  const introBlocks = config.introBlocks ?? DEFAULT_VILLA_INTRO_BLOCKS;

  useEffect(() => {
    if (!openPopover) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        bookingBarRef.current &&
        !bookingBarRef.current.contains(event.target as Node)
      ) {
        setOpenPopover(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPopover(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openPopover]);

  useEffect(() => {
    const handleScrollSpy = () => {
      const headerHeight =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            '--header-height',
          ),
        ) || 80;
      const offset = headerHeight + 110;
      const guideEl = document.getElementById('stay-guide');
      const roomsEl = document.getElementById('room-select');
      const guideTriggerTop = Math.max(offset, window.innerHeight * 0.65);
      const reachedPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 16;

      if (window.innerWidth <= 1024 && tabsWrapRef.current) {
        const wrapTop = tabsWrapRef.current.getBoundingClientRect().top;
        setIsMobileTabsFixed(wrapTop <= headerHeight - 1);
        if (tabsBarRef.current) {
          setMobileTabsHeight(tabsBarRef.current.offsetHeight);
        }
      } else {
        setIsMobileTabsFixed(false);
      }

      if (
        (guideEl &&
          (guideEl.getBoundingClientRect().top <= guideTriggerTop ||
            reachedPageBottom))
      ) {
        setActiveTab('guide');
      } else if (roomsEl && roomsEl.getBoundingClientRect().top <= offset) {
        setActiveTab('rooms');
      } else {
        setActiveTab('intro');
      }
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    window.addEventListener('resize', handleScrollSpy, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScrollSpy);
      window.removeEventListener('resize', handleScrollSpy);
    };
  }, []);

  const handleTabClick = (tab: (typeof VILLA_TABS)[number]) => {
    setActiveTab(tab.id);
    const target = document.getElementById(tab.targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleStepSlide = (dir: 1 | -1) => {
    if (config.slides.length <= 1) return;
    setSlideState((prev) => {
      const nextIndex = prev.activeIndex + dir;
      if (nextIndex < 0 || nextIndex >= config.slides.length) return prev;
      return { activeIndex: nextIndex, direction: dir };
    });
  };

  return (
    <main className="forest-villa-page">
      <section
        className="forest-villa-slider"
        aria-label={config.sliderAriaLabel}
      >
        <div
          ref={sliderViewportRef}
          className="forest-villa-slider__viewport"
        >
          {config.slides.map((slide, index) => {
            const isActive = index === activeIndex;
            const rawOffset = index - activeIndex;
            const halfSlideCount = config.slides.length / 2;
            const slideOffset =
              config.slides.length % 2 === 0 &&
              Math.abs(rawOffset) === halfSlideCount
                ? -slideState.direction * halfSlideCount
                : rawOffset > halfSlideCount
                  ? rawOffset - config.slides.length
                  : rawOffset < -halfSlideCount
                    ? rawOffset + config.slides.length
                    : rawOffset;

            return (
              <div
                key={slide.id}
                className={`forest-villa-slider__slide ${
                  isActive ? 'forest-villa-slider__slide--current' : ''
                }`}
                aria-hidden={!isActive}
                style={{ transform: `translateX(${slideOffset * 100}%)` }}
              >
                {slide.imageSrc ? (
                  <img
                    src={slide.imageSrc}
                    alt={slide.imageAlt}
                    className="forest-villa-slider__img"
                  />
                ) : null}
              </div>
            );
          })}
        </div>

        <button
          type="button"
          className="forest-villa-slider__nav forest-villa-slider__nav--prev"
          aria-label="이전 객실 이미지"
          disabled={activeIndex === 0}
          onClick={() => handleStepSlide(-1)}
        >
          <span className="forest-villa-slider__nav-icon" aria-hidden="true" />
        </button>

        <button
          type="button"
          className="forest-villa-slider__nav forest-villa-slider__nav--next"
          aria-label="다음 객실 이미지"
          disabled={activeIndex === config.slides.length - 1}
          onClick={() => handleStepSlide(1)}
        >
          <span
            className="forest-villa-slider__nav-icon forest-villa-slider__nav-icon--next"
            aria-hidden="true"
          />
        </button>

        <div className="forest-villa-slider__counter" aria-live="polite">
          {activeIndex + 1} / {config.slides.length}
        </div>
      </section>

      <section
        className="forest-villa-detail"
        aria-label={config.detailAriaLabel}
      >
        <div className="forest-villa-detail__main">
          <h1 className="forest-villa-detail__title">{config.title}</h1>

          <ul className="forest-villa-detail__keywords" aria-label="키워드">
            {VILLA_KEYWORDS.map((keyword) => (
              <li key={keyword} className="forest-villa-detail__keyword">
                {keyword}
              </li>
            ))}
          </ul>

          <div className="forest-villa-detail__divider" aria-hidden="true" />

          <div
            ref={tabsWrapRef}
            className="forest-villa-tabs-wrap"
            style={
              isMobileTabsFixed && mobileTabsHeight
                ? { minHeight: `${mobileTabsHeight}px` }
                : undefined
            }
          >
            <div
              ref={tabsBarRef}
              className={`forest-villa-tabs ${
                isMobileTabsFixed ? 'forest-villa-tabs--fixed' : ''
              }`}
              role="tablist"
              aria-label="객실 상세 정보 탭"
            >
              {VILLA_TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`forest-villa-tabs__btn ${
                      isSelected ? 'forest-villa-tabs__btn--active' : ''
                    }`}
                    onClick={() => handleTabClick(tab)}
                  >
                    <span className="forest-villa-tabs__label">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="forest-villa-detail__divider forest-villa-detail__divider--bottom"
            aria-hidden="true"
          />

          <section
            id="stay-intro"
            className="forest-villa-intro"
            aria-label="스테이 소개"
          >
            <h2 className="forest-villa-intro__title">{config.introTitle}</h2>

            {introBlocks.map((block) => (
              <Fragment key={block.id}>
                <div className={`forest-villa-intro__media ${block.mediaClass}`}>
                  <img
                    src={block.imageSrc}
                    alt={block.imageAlt}
                    className="forest-villa-intro__img"
                  />
                </div>

                <p className="forest-villa-intro__desc">
                  {block.lines.map((line, idx) => (
                    <Fragment key={idx}>
                      {line}
                      {idx < block.lines.length - 1 && (
                        <>
                          {' '}
                          <br />
                        </>
                      )}
                    </Fragment>
                  ))}
                </p>
              </Fragment>
            ))}
          </section>

          <section
            id="room-select"
            className="forest-villa-rooms"
            aria-label="객실 선택"
          >
            <h2 className="forest-villa-rooms__title">객실 선택</h2>

            <div className="forest-villa-rooms__list">
              {config.rooms.map((room, index) => {
                const roomImages = [
                  { imageSrc: room.imageSrc, imageAlt: room.imageAlt },
                  ...(room.imageSlides ?? []),
                ];
                const activeImageIndex =
                  roomImageIndexes[room.id] ?? 0;
                const hasRoomImageSlides = roomImages.length > 1;

                return (
                  <article
                    key={room.id}
                    className={`forest-villa-room-card ${
                      selectedRoom.id === room.id
                        ? 'forest-villa-room-card--selected'
                        : ''
                    }`}
                  >
                    <div className="forest-villa-room-card__media">
                      {roomImages.map((image, imageIndex) => {
                        const isActive = imageIndex === activeImageIndex;
                        const rawOffset = imageIndex - activeImageIndex;
                        const slideOffset =
                          rawOffset > roomImages.length / 2
                            ? rawOffset - roomImages.length
                            : rawOffset < -roomImages.length / 2
                              ? rawOffset + roomImages.length
                              : rawOffset;
                        return (
                          <img
                            key={image.imageSrc}
                            src={image.imageSrc}
                            alt={isActive ? image.imageAlt : ''}
                            aria-hidden={!isActive}
                            className={`forest-villa-room-card__img ${
                              isActive
                                ? 'forest-villa-room-card__img--active'
                                : ''
                            }`}
                            style={{
                              transform: `translateX(${slideOffset * 100}%)`,
                            }}
                          />
                        );
                      })}

                      {hasRoomImageSlides ? (
                        <>
                          <button
                            type="button"
                            className={`forest-villa-room-card__arrow forest-villa-room-card__arrow--previous forest-villa-room-card__arrow--${config.roomImageArrowColors[index]}`}
                            aria-label={`${room.name} 이전 이미지`}
                            disabled={activeImageIndex === 0}
                            onClick={() =>
                              setRoomImageIndexes((previous) => {
                                const previousIndex = previous[room.id] ?? 0;
                                if (previousIndex === 0) return previous;
                                return {
                                  ...previous,
                                  [room.id]: previousIndex - 1,
                                };
                              })
                            }
                          />
                          <button
                            type="button"
                            className={`forest-villa-room-card__arrow forest-villa-room-card__arrow--next forest-villa-room-card__arrow--${config.roomImageArrowColors[index]}`}
                            aria-label={`${room.name} 다음 이미지`}
                            disabled={activeImageIndex === roomImages.length - 1}
                            onClick={() =>
                              setRoomImageIndexes((previous) => {
                                const previousIndex = previous[room.id] ?? 0;
                                if (previousIndex >= roomImages.length - 1) {
                                  return previous;
                                }
                                return {
                                  ...previous,
                                  [room.id]: previousIndex + 1,
                                };
                              })
                            }
                          />
                          <div
                            className="forest-villa-room-card__anchors"
                            role="group"
                            aria-label={`${room.name} 이미지 선택`}
                          >
                            {roomImages.map((image, imageIndex) => (
                              <button
                                key={image.imageSrc}
                                type="button"
                                className={`forest-villa-room-card__anchor ${
                                  imageIndex === activeImageIndex
                                    ? 'forest-villa-room-card__anchor--active'
                                    : ''
                                }`}
                                aria-label={`${imageIndex + 1}번 이미지 보기`}
                                aria-pressed={imageIndex === activeImageIndex}
                                onClick={() =>
                                  setRoomImageIndexes((previous) => ({
                                    ...previous,
                                    [room.id]: imageIndex,
                                  }))
                                }
                              />
                            ))}
                          </div>
                        </>
                      ) : (
                        <>
                          <span
                            className={`forest-villa-room-card__arrow forest-villa-room-card__arrow--previous forest-villa-room-card__arrow--${config.roomImageArrowColors[index]}`}
                            aria-hidden="true"
                          />
                          <span
                            className={`forest-villa-room-card__arrow forest-villa-room-card__arrow--next forest-villa-room-card__arrow--${config.roomImageArrowColors[index]}`}
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </div>

                    <div className="forest-villa-room-card__body">
                    <div className="forest-villa-room-card__top">
                      <h3 className="forest-villa-room-card__name">
                        {room.name}
                      </h3>

                      <div className="forest-villa-room-card__specs">
                        <p className="forest-villa-room-card__spec-line">
                          {room.meta}
                        </p>
                        <p className="forest-villa-room-card__spec-line forest-villa-room-card__spec-line--inline">
                          {room.details.map((item, idx) => (
                            <span
                              key={`${room.id}-d-${idx}`}
                              aria-hidden={item === '|' ? true : undefined}
                            >
                              {item}
                            </span>
                          ))}
                        </p>
                        <p className="forest-villa-room-card__spec-line">
                          {room.benefit}
                        </p>
                      </div>
                    </div>

                    <div className="forest-villa-room-card__bottom">
                      <div className="forest-villa-room-card__price-group">
                        <div className="forest-villa-room-card__price-row">
                          <span className="forest-villa-room-card__price">
                            {formatWon(room.nightlyPrice, true)}
                          </span>
                          <span className="forest-villa-room-card__unit">
                            /박
                          </span>
                        </div>
                        <p className="forest-villa-room-card__tax-note">
                          세금 및 서비스 요금 포함
                        </p>
                      </div>

                      <button
                        type="button"
                        className="forest-villa-room-card__select-btn"
                        onClick={() => setSelectedRoomId(room.id)}
                      >
                        객실 선택
                      </button>
                    </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section
            id="stay-guide"
            className="forest-villa-guide"
            aria-label="안내 사항"
          >
            <h2 className="forest-villa-guide__title">안내 사항</h2>

            <div className="forest-villa-guide__list">
              {VILLA_GUIDE_ITEMS.map((item) => {
                const isOpen = Boolean(openGuideIds[item.id]);
                return (
                  <div key={item.id} className="forest-villa-guide__item">
                    <button
                      type="button"
                      className="forest-villa-guide__trigger"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenGuideIds((prev) => ({
                          ...prev,
                          [item.id]: !prev[item.id],
                        }))
                      }
                    >
                      <span className="forest-villa-guide__label">
                        {item.title}
                      </span>
                      <span
                        className={`forest-villa-guide__chevron ${
                          isOpen ? 'forest-villa-guide__chevron--open' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="forest-villa-guide__panel">
                        {item.groups.map((group) => (
                          <div
                            key={group.subtitle}
                            className="forest-villa-guide__group"
                          >
                            <h3 className="forest-villa-guide__group-title">
                              {group.subtitle}
                            </h3>
                            <ul className="forest-villa-guide__bullets">
                              {group.items.map((line) => (
                                <li key={line}>{line}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}

                    <div
                      className="forest-villa-guide__divider"
                      aria-hidden="true"
                    />
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <aside
          className={`forest-villa-sidebar ${
            openPopover ? 'forest-villa-sidebar--popover-open' : ''
          }`}
          aria-label="객실 예약 요약"
        >
          <div className="forest-villa-booking-card">
            <div
              ref={bookingBarRef}
              className="forest-villa-booking-card__bar-wrap"
            >
              <div className="forest-villa-booking-card__bar">
                <button
                  type="button"
                  className="forest-villa-booking-card__bar-btn"
                  aria-expanded={openPopover === 'schedule'}
                  aria-label={`일정 선택 (${formatKoreanDateWithDay(checkInDate)} - ${formatKoreanDateWithDay(displayCheckOut)})`}
                  title={`${formatKoreanDateWithDay(checkInDate)} - ${formatKoreanDateWithDay(displayCheckOut)}`}
                  onClick={() =>
                    setOpenPopover((prev) =>
                      prev === 'schedule' ? null : 'schedule',
                    )
                  }
                >
                  <span
                    className="forest-villa-booking-card__icon forest-villa-booking-card__icon--schedule"
                    aria-hidden="true"
                  />
                  <span>
                    {formatDotDateWithDay(checkInDate)} -{' '}
                    {formatDotDateWithDay(displayCheckOut)}
                  </span>
                </button>

                <span
                  className="forest-villa-booking-card__bar-sep"
                  aria-hidden="true"
                >
                  |
                </span>

                <button
                  type="button"
                  className="forest-villa-booking-card__bar-btn"
                  aria-expanded={openPopover === 'guests'}
                  aria-label={`인원 선택 (성인 ${adults} / 아동 ${children})`}
                  title={`성인 ${adults} / 아동 ${children}`}
                  onClick={() =>
                    setOpenPopover((prev) =>
                      prev === 'guests' ? null : 'guests',
                    )
                  }
                >
                  <span
                    className="forest-villa-booking-card__icon forest-villa-booking-card__icon--person"
                    aria-hidden="true"
                  />
                  <span>
                    성인 {adults} / 아동 {children}
                  </span>
                </button>
              </div>

              {openPopover === 'schedule' && (
                <ScheduleDatePicker
                  mode="range"
                  checkInDate={checkInDate}
                  checkOutDate={checkOutDate}
                  onChangeRange={(nextCheckIn, nextCheckOut) => {
                    setDates(nextCheckIn, nextCheckOut);
                  }}
                  onClose={() => setOpenPopover(null)}
                />
              )}

              {openPopover === 'guests' && (
                <div className="forest-villa-booking-card__popover">
                  <div className="forest-villa-booking-card__stepper-row">
                    <span className="forest-villa-booking-card__stepper-title">
                      성인
                    </span>
                    <div className="forest-villa-booking-card__stepper-controls">
                      <button
                        type="button"
                        className="forest-villa-booking-card__stepper-btn"
                        disabled={adults <= 1}
                        aria-label="성인 인원 감소"
                        onClick={() => setAdults((v) => Math.max(1, v - 1))}
                      >
                        -
                      </button>
                      <span className="forest-villa-booking-card__stepper-count">
                        {adults}
                      </span>
                      <button
                        type="button"
                        className="forest-villa-booking-card__stepper-btn"
                        disabled={adults >= 6}
                        aria-label="성인 인원 증가"
                        onClick={() => setAdults((v) => Math.min(6, v + 1))}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="forest-villa-booking-card__stepper-row">
                    <span className="forest-villa-booking-card__stepper-title">
                      아동
                    </span>
                    <div className="forest-villa-booking-card__stepper-controls">
                      <button
                        type="button"
                        className="forest-villa-booking-card__stepper-btn"
                        disabled={children <= 0}
                        aria-label="아동 인원 감소"
                        onClick={() => setChildren((v) => Math.max(0, v - 1))}
                      >
                        -
                      </button>
                      <span className="forest-villa-booking-card__stepper-count">
                        {children}
                      </span>
                      <button
                        type="button"
                        className="forest-villa-booking-card__stepper-btn"
                        disabled={children >= 4}
                        aria-label="아동 인원 증가"
                        onClick={() => setChildren((v) => Math.min(4, v + 1))}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="forest-villa-booking-card__popover-done"
                    onClick={() => setOpenPopover(null)}
                  >
                    완료
                  </button>
                </div>
              )}
            </div>

            <div className="forest-villa-booking-card__room-column">
              <div className="forest-villa-room-picker">
                <button
                  type="button"
                  className="forest-villa-room-picker__trigger"
                  aria-expanded={isRoomMenuOpen}
                  onClick={() => setIsRoomMenuOpen((prev) => !prev)}
                >
                  <VillaRoomSummaryContent room={selectedRoom} />
                  <span
                    className={`forest-villa-room-picker__chevron ${
                      isRoomMenuOpen
                        ? 'forest-villa-room-picker__chevron--open'
                        : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isRoomMenuOpen && (
                  <div
                    className="forest-villa-room-picker__dropdown"
                    role="listbox"
                    aria-label="다른 객실 선택"
                  >
                    {otherRooms.map((room) => (
                      <button
                        key={room.id}
                        type="button"
                        role="option"
                        aria-selected={false}
                        className="forest-villa-room-picker__option"
                        onClick={() => {
                          setSelectedRoomId(room.id);
                          setIsRoomMenuOpen(false);
                        }}
                      >
                        <VillaRoomSummaryContent room={room} />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="forest-villa-booking-card__rate">
                <span className="forest-villa-booking-card__rate-price">
                  {formatWon(selectedRoom.nightlyPrice)}
                </span>
                <span className="forest-villa-booking-card__rate-unit">
                  /박
                </span>
              </div>
            </div>

            <div className="forest-villa-options" aria-label="옵션 선택">
              <div className="forest-villa-options__header">
                <p className="forest-villa-options__heading">Option</p>
              </div>

              <div className="forest-villa-options__categories">
                {RESERVE_OPTION_CATEGORIES.map((category, categoryIdx) => {
                  const isOpen = openOptionId === category.id;
                  const hasNextCategory =
                    categoryIdx < RESERVE_OPTION_CATEGORIES.length - 1;
                  return (
                    <div
                      key={category.id}
                      className="forest-villa-options__category"
                    >
                      <button
                        type="button"
                        className="forest-villa-options__trigger"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenOptionId((prev) =>
                            prev === category.id ? null : category.id,
                          )
                        }
                      >
                        <span className="forest-villa-options__category-title">
                          {category.heading}
                        </span>
                        <span
                          className={`forest-villa-options__toggle-icon ${
                            isOpen
                              ? 'forest-villa-options__toggle-icon--open'
                              : ''
                          }`}
                          aria-hidden="true"
                        >
                          <img
                            src="/icons/plus-btn.svg"
                            alt=""
                            width={10}
                            height={10}
                            className="forest-villa-options__icon-plus"
                          />
                          <img
                            src="/icons/minus-btn.svg"
                            alt=""
                            width={10}
                            height={10}
                            className="forest-villa-options__icon-minus"
                          />
                        </span>
                      </button>

                      {isOpen && (
                        <div className="forest-villa-options__panel">
                          {category.items.map((item) => (
                            <div
                              key={item.id}
                              className="forest-villa-options__item"
                            >
                              <div className="forest-villa-options__info">
                                <span className="forest-villa-options__title">
                                  {item.title}
                                </span>
                                <span className="forest-villa-options__sub">
                                  {item.subtitle}
                                </span>
                              </div>

                              <div className="forest-villa-options__variants">
                                {item.variants.map((variant) => {
                                  const qty = optionQuantities[variant.id] ?? 0;
                                  const maxReached =
                                    variant.maxQty !== undefined &&
                                    qty >= variant.maxQty;
                                  return (
                                    <div
                                      key={variant.id}
                                      className="forest-villa-options__variant"
                                    >
                                      {variant.label && (
                                        <span className="forest-villa-options__variant-label">
                                          {variant.label}
                                        </span>
                                      )}
                                      <span className="forest-villa-options__price">
                                        {formatOptionPrice(variant.price)}
                                      </span>
                                      <div className="forest-villa-options__stepper">
                                        <button
                                          type="button"
                                          className="forest-villa-options__stepper-btn"
                                          disabled={qty <= 0}
                                          aria-label={`${item.title}${variant.label ? ` ${variant.label}` : ''} 수량 감소`}
                                          onClick={() =>
                                            updateOptionQuantity(
                                              variant.id,
                                              -1,
                                              variant.maxQty,
                                            )
                                          }
                                        >
                                          -
                                        </button>
                                        <span className="forest-villa-options__stepper-qty">
                                          {qty}
                                        </span>
                                        <button
                                          type="button"
                                          className="forest-villa-options__stepper-btn"
                                          disabled={maxReached}
                                          aria-label={`${item.title}${variant.label ? ` ${variant.label}` : ''} 수량 증가`}
                                          onClick={() =>
                                            updateOptionQuantity(
                                              variant.id,
                                              1,
                                              variant.maxQty,
                                            )
                                          }
                                        >
                                          +
                                        </button>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                          {hasNextCategory && (
                            <div
                              className="forest-villa-options__divider"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="forest-villa-summary">
              <div className="forest-villa-summary__row">
                <span className="forest-villa-summary__fee-label">
                  객실 요금
                </span>
                <span className="forest-villa-summary__fee-value">
                  {formatWon(selectedRoom.nightlyPrice)} x {nights}박
                </span>
              </div>

              {optionsFeeTotal > 0 && (
                <div className="forest-villa-summary__row forest-villa-summary__row--option">
                  <span className="forest-villa-summary__fee-label">
                    옵션 요금
                  </span>
                  <span className="forest-villa-summary__fee-value">
                    + {formatWon(optionsFeeTotal)}
                  </span>
                </div>
              )}

              <div className="forest-villa-summary__divider" aria-hidden="true" />

              <div className="forest-villa-summary__row forest-villa-summary__row--total">
                <span className="forest-villa-summary__total-label">총액</span>
                <span className="forest-villa-summary__total-value">
                  {formatWon(totalPrice)}
                </span>
              </div>

              <button
                type="button"
                className="forest-villa-summary__reserve-btn"
                onClick={() => {
                  setSelectedRoomId(selectedRoom.id);
                  onNavigate?.('/reserve');
                }}
              >
                예약하기
              </button>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
