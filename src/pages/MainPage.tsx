import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LodgeCard, ViewMoreButton } from '../commons';
import {
  ScheduleDatePicker,
  addDaysToIso,
} from '../components/ScheduleDatePicker';
import {
  ServiceScrollShowcase,
  type ServiceSectionItem,
} from '../components/ServiceScrollShowcase';
import './MainPage.css';

gsap.registerPlugin(ScrollTrigger);

type ReserveTab = 'lodge' | 'cellar';

const TAB_TYPE_CONFIG: Record<
  ReserveTab,
  { label: string; options: readonly string[] }
> = {
  lodge: {
    label: '객실 선택',
    options: ['Forest Villa', 'Stone Villa', 'Valley Suite'],
  },
  cellar: {
    label: '타입 선택',
    options: ['Main Cellar', 'Botanica', 'The Amber Lounge'],
  },
};

const INTRO_MAIN_IMAGE = '/images/main-center-img.jpg';

const KV_EYEBROW_ITEMS = [
  { label: 'LODGE', href: '/lodge' },
  { label: '|', href: null },
  { label: 'SHALA', href: '/shala' },
  { label: '|', href: null },
  { label: 'CELLAR', href: '/cellar' },
] as const;
const KV_TITLE_LINES = ['TEMENOS', 'HOUSE'] as const;

const INTRO_TITLE_LINES = [
  'Nothing',
  'More',
  'Than the',
  'Whispering',
  'Green.',
] as const;

const INTRO_DESC_LINES = [
  '통창 너머로 스며드는 숲의 빛과 나뭇잎을 스치는',
  '바람 소리 외에는 아무것도 허락되지 않는 곳.',
  '테메노스는 자연을 거스르지 않는 절제된 건축 속에',
  '온전한 침묵과 고요를 담아냈습니다.',
] as const;

const INTRO_GALLERY_IMAGES = [
  { id: 1, src: '/images/main-side-img1.jpg', alt: '테메노스 공간 이미지 1' },
  { id: 2, src: '/images/main-side-img2.jpg', alt: '테메노스 공간 이미지 2' },
  { id: 3, src: '/images/main-side-img3.jpg', alt: '테메노스 공간 이미지 3' },
  { id: 4, src: '/images/main-side-img4.jpg', alt: '테메노스 공간 이미지 4' },
  { id: 5, src: '/images/main-side-img5.jpg', alt: '테메노스 공간 이미지 5' },
] as const;

const SERVICE_SECTIONS: readonly ServiceSectionItem[] = [
  {
    id: 'house',
    title: 'HOUSE',
    lines: [
      '바람의 소리와 햇살의 온기가 머무는 프라이빗 스테이.',
      '번잡한 도심을 떠나 자연이 건네는 다정한 위로 속에',
      '머물러보세요.',
    ],
    href: '#lodge',
    imageSrc: '/images/main-house-img.jpg',
    imageAlt: 'TEMENOS HOUSE 공간',
  },
  {
    id: 'shala',
    title: 'SHALA',
    lines: [
      '숲의 숨결과 고요한 정적이 깃든 요가와 명상의 공간.',
      '몸과 마음이 본연의 균형을 되찾는 깊이 있는',
      '수련의 시간을 선사합니다.',
    ],
    href: '#shala',
    imageSrc: '/images/main-shala-img.jpg',
    imageAlt: 'TEMENOS SHALA 공간',
  },
  {
    id: 'cellar',
    title: 'CELLAR',
    lines: [
      '세월의 결이 깃든 아늑하고 프라이빗한 테이스팅',
      '라운지. 머무는 시간의 가치를 더욱 풍요롭게 만드는',
      '미식의 여정을 선사합니다.',
    ],
    href: '#cellar',
    imageSrc: '/images/main-cellar-img.jpg',
    imageAlt: 'TEMENOS CELLAR 공간',
  },
];

const LODGE_CARDS = [
  {
    id: 'forest-villa',
    name: 'FOREST VILLA',
    imageSrc: '/images/lodge-forest-villa.jpg',
    imageAlt: 'Forest Villa 프라이빗 독채',
    features: ['독채', '조식 포함', '단독 풀 이용 가능'],
    price: '₩550,000~',
  },
  {
    id: 'stone-villa',
    name: 'STONE VILLA',
    imageSrc: '/images/lodge-stone-villa.jpg',
    imageAlt: 'Stone Villa 프라이빗 독채',
    features: ['독채', '조식 포함', '단독 풀 이용 가능'],
    price: '₩550,000~',
  },
  {
    id: 'valley-suite',
    name: 'VALLEY SUITE',
    imageSrc: '/images/lodge-valley-suite.jpg',
    imageAlt: 'Valley Suite 프라이빗 독채',
    features: ['독채', '조식 포함', '단독 풀 이용 가능'],
    price: '₩550,000~',
  },
] as const;

const EXPERIENCE_CARDS = [
  {
    id: 'pool',
    category: '수영장',
    title: 'Swimming Pool',
    descriptionLines: [
      '사계절 내내 쾌적한 온수로',
      '운영되는 프라이빗 풀에서',
      '여유로운 휴식을 즐겨보세요.',
    ],
    href: '#service',
    imageSrc: '/images/beyond-pool.jpg',
    imageAlt: '테메노스 프라이빗 풀',
  },
  {
    id: 'fitness',
    category: '피트니스',
    title: 'Fitness',
    descriptionLines: [
      '최신식 운동 기구와 쾌적한 공간에서',
      '일상의 활력을 깨우는 건강한',
      '운동 루틴을 경험해보세요.',
    ],
    href: '#service',
    imageSrc: '/images/beyond-fitness.jpg',
    imageAlt: '테메노스 피트니스 공간',
  },
  {
    id: 'spa',
    category: '스파',
    title: 'Premium Spa',
    descriptionLines: [
      '프라이빗 테라피와 섬세한 케어로',
      '지친 몸과 마음에 온전한 평온과',
      '휴식을 선사합니다.',
    ],
    href: '#shala',
    imageSrc: '/images/beyond-spa.jpg',
    imageAlt: '테메노스 스파 공간',
  },
  {
    id: 'trail',
    category: '산책로',
    title: 'Forest Trail',
    descriptionLines: [
      '사계절의 아름다운 숲길을 따라',
      '걸으며 맑은 공기와 자연의 고요함',
      '속에서 여유로운 산책을 즐겨보세요.',
    ],
    href: '#about',
    imageSrc: '/images/beyond-trail.jpg',
    imageAlt: '테메노스 숲 산책로',
  },
] as const;

function formatKoreanMonthDay(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  if (Number.isNaN(month) || Number.isNaN(day)) return isoDate;
  return `${month}월 ${day}일`;
}

function renderSplitLines(
  lines: readonly string[],
  maskClass: string,
  lineClass: string,
  charClass: string,
) {
  return lines.map((line) => (
    <span key={line} className={maskClass} aria-hidden="true">
      <span className={lineClass}>
        {Array.from(line).map((char, charIdx) => (
          <span key={`${line}-${charIdx}`} className={charClass}>
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </span>
  ));
}

export interface MainPageProps {
  onNavigate?: (path: string) => void;
}

export function MainPage({ onNavigate }: MainPageProps) {
  const [activeTab, setActiveTab] = useState<ReserveTab>('lodge');
  const [checkInDate, setCheckInDate] = useState<string>('2026-11-13');
  const [checkOutDate, setCheckOutDate] = useState<string>('2026-11-15');
  const [cellarDate, setCellarDate] = useState<string>('2026-11-13');
  const [cellarTime, setCellarTime] = useState<string>('18:00');
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(1);
  const [selectedTypes, setSelectedTypes] = useState<Record<ReserveTab, string>>({
    lodge: TAB_TYPE_CONFIG.lodge.options[0],
    cellar: TAB_TYPE_CONFIG.cellar.options[0],
  });
  const [openPopover, setOpenPopover] = useState<
    'schedule' | 'guests' | 'room' | null
  >(null);
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [activeExperienceCard, setActiveExperienceCard] = useState<
    string | null
  >(null);

  const currentTypeConfig = TAB_TYPE_CONFIG[activeTab];
  const currentSelectedType = selectedTypes[activeTab];

  const scheduleRef = useRef<HTMLDivElement | null>(null);
  const guestsRef = useRef<HTMLDivElement | null>(null);
  const roomRef = useRef<HTMLDivElement | null>(null);
  const kvRef = useRef<HTMLElement | null>(null);
  const introRef = useRef<HTMLElement | null>(null);
  const experienceRef = useRef<HTMLElement | null>(null);
  const bannerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const kvEl = kvRef.current;
    if (!kvEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const kvTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        kvTl
          .from('.main-kv__img', {
            scale: 1.07,
            duration: 1.8,
            ease: 'power2.out',
            clearProps: 'transform',
          })
          .from(
            '.main-kv__title-line',
            {
              letterSpacing: '0.1em',
              duration: 1.35,
              ease: 'expo.out',
              clearProps: 'letterSpacing',
            },
            0.05,
          )
          .from(
            '.main-kv__title-char',
            {
              yPercent: 100,
              opacity: 0,
              filter: 'blur(8px)',
              duration: 1.15,
              stagger: { each: 0.035, from: 'center' },
              ease: 'expo.out',
              clearProps: 'transform,opacity,filter',
            },
            0.05,
          )
          .from(
            '.main-kv__eyebrow-item',
            {
              y: 14,
              opacity: 0,
              duration: 0.85,
              stagger: 0.08,
              clearProps: 'transform,opacity',
            },
            0.45,
          );
      },
      kvEl,
    );

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const introEl = introRef.current;
    if (!introEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 1280px)',
        canAnimate: '(prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const { isDesktop, canAnimate } = context.conditions ?? {};
        if (!canAnimate) return;

        const revealTl = gsap.timeline({
          scrollTrigger: {
            trigger: introEl,
            start: 'top 76%',
            once: true,
          },
        });

        revealTl
          .from('.main-intro__title-char', {
            y: 34,
            rotateX: -32,
            rotateZ: 2.5,
            opacity: 0,
            filter: 'blur(7px)',
            duration: 1.05,
            stagger: { each: 0.024, from: 'start' },
            ease: 'expo.out',
            clearProps: 'transform,opacity,filter',
          })
          .from(
            '.main-intro__media',
            {
              y: 36,
              opacity: 0,
              clipPath: 'inset(8% 0% 0% 0%)',
              duration: 1.05,
              ease: 'power3.out',
              clearProps: 'transform,opacity,clipPath',
            },
            0.12,
          )
          .from(
            '.main-intro__desc-line',
            {
              x: -20,
              opacity: 0,
              clipPath: 'inset(0 100% 0 0)',
              duration: 0.95,
              stagger: 0.14,
              ease: 'power2.out',
              clearProps: 'transform,opacity,clipPath',
            },
            0.22,
          )
          .from(
            ['.main-intro__more-btn', '.main-intro__gallery'],
            {
              y: 22,
              scale: 0.97,
              opacity: 0,
              duration: 0.85,
              stagger: 0.14,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.48,
          );

        if (isDesktop) {
          gsap.to('.main-intro__title-col', {
            y: 44,
            ease: 'none',
            scrollTrigger: {
              trigger: introEl,
              start: 'top 30%',
              end: 'bottom top',
              scrub: 1.4,
              invalidateOnRefresh: true,
            },
          });
        }

        gsap.fromTo(
          '.main-intro__main-img',
          { yPercent: -5, scale: 1.1 },
          {
            yPercent: 5,
            scale: 1.1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.main-intro__media',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
              invalidateOnRefresh: true,
            },
          },
        );
      },
      introEl,
    );

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const experienceEl = experienceRef.current;
    if (!experienceEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: experienceEl,
            start: 'top 80%',
            once: true,
          },
        });

        tl.from(['.main-experience__title', '.main-experience__desc'], {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }).from(
          '.main-experience__card',
          {
            y: 32,
            opacity: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.22,
        );
      },
      experienceEl,
    );

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const bannerEl = bannerRef.current;
    if (!bannerEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        gsap.from(
          [
            '.main-banner__title',
            '.main-banner__desc',
            '.main-banner__actions',
          ],
          {
            y: 28,
            opacity: 0,
            duration: 0.85,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: bannerEl,
              start: 'top 80%',
              once: true,
            },
          },
        );
      },
      bannerEl,
    );

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % INTRO_GALLERY_IMAGES.length);
    }, 2000);

    return () => window.clearInterval(timerId);
  }, [activeSlide]);

  const closePopover = () => {
    setOpenPopover(null);
    if (activeTab === 'lodge' && checkInDate && !checkOutDate) {
      setCheckOutDate(addDaysToIso(checkInDate, 1));
    }
  };

  useEffect(() => {
    if (!openPopover) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        scheduleRef.current?.contains(target) ||
        guestsRef.current?.contains(target) ||
        roomRef.current?.contains(target)
      ) {
        return;
      }
      closePopover();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closePopover();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openPopover, activeTab, checkInDate, checkOutDate]);

  return (
    <main>
      <section id="kv" className="main-kv" ref={kvRef} aria-label="메인 키비주얼">
        <img
          src="/images/main-kv-img.jpg"
          alt="TEMENOS 메인 키비주얼"
          className="main-kv__img"
        />

        <div className="main-kv__overlay">
          <div className="main-kv__center">
            <p className="main-kv__eyebrow aboreto-regular">
              {KV_EYEBROW_ITEMS.map((item, idx) =>
                item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className="main-kv__eyebrow-item main-kv__eyebrow-link"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate(item.href);
                      }
                    }}
                  >
                    {item.label}
                  </a>
                ) : (
                  <span
                    key={`${item.label}-${idx}`}
                    className="main-kv__eyebrow-item"
                    aria-hidden="true"
                  >
                    {item.label}
                  </span>
                ),
              )}
            </p>

            <h1
              className="main-kv__title aboreto-regular"
              aria-label="TEMENOS HOUSE"
            >
              {renderSplitLines(
                KV_TITLE_LINES,
                'main-kv__title-mask',
                'main-kv__title-line',
                'main-kv__title-char',
              )}
            </h1>
          </div>
        </div>
      </section>

      <section id="reserve-box" className="main-reserve" aria-label="예약 탭">
        <div className="main-reserve__box">
          <div className="main-reserve__tabs" role="tablist" aria-label="예약 구분">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'lodge'}
              className={`main-reserve__tab ${activeTab === 'lodge' ? 'main-reserve__tab--active' : ''
                }`}
              onClick={() => {
                setActiveTab('lodge');
                setOpenPopover(null);
              }}
            >
              <span>Lodge</span>
              <span className="main-reserve__tab-indicator" aria-hidden="true" />
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'cellar'}
              className={`main-reserve__tab ${activeTab === 'cellar' ? 'main-reserve__tab--active' : ''
                }`}
              onClick={() => {
                setActiveTab('cellar');
                setOpenPopover(null);
              }}
            >
              <span>Cellar</span>
              <span className="main-reserve__tab-indicator" aria-hidden="true" />
            </button>
          </div>

          <div className="main-reserve__panel" role="tabpanel">
            <div className="main-reserve__options">
              <div className="main-reserve__field" ref={roomRef}>
                <span className="main-reserve__field-label">
                  {currentTypeConfig.label}
                </span>

                <button
                  type="button"
                  className="main-reserve__trigger main-reserve__room-trigger"
                  aria-expanded={openPopover === 'room'}
                  aria-haspopup="listbox"
                  onClick={() =>
                    setOpenPopover((prev) => (prev === 'room' ? null : 'room'))
                  }
                >
                  <span className="main-reserve__room-value">
                    {currentSelectedType}
                  </span>
                  <img
                    src="/icons/drop-down-icon.svg"
                    alt=""
                    aria-hidden="true"
                    className={`main-reserve__dropdown-icon ${openPopover === 'room'
                        ? 'main-reserve__dropdown-icon--open'
                        : ''
                      }`}
                  />
                </button>

                {openPopover === 'room' && (
                  <div
                    className="main-reserve__popover main-reserve__popover--room"
                    role="listbox"
                    aria-label={currentTypeConfig.label}
                  >
                    {currentTypeConfig.options.map((type) => {
                      const isSelected = currentSelectedType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          className={`main-reserve__room-option ${isSelected ? 'main-reserve__room-option--active' : ''
                            }`}
                          onClick={() => {
                            setSelectedTypes((prev) => ({
                              ...prev,
                              [activeTab]: type,
                            }));
                            setOpenPopover(null);
                          }}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <img
                src="/icons/tab-line-icon.svg"
                alt=""
                aria-hidden="true"
                className="main-reserve__divider main-reserve__divider--after-room"
              />

              <div className="main-reserve__field" ref={scheduleRef}>
                <span className="main-reserve__field-label">일정</span>

                <button
                  type="button"
                  className="main-reserve__trigger main-reserve__date-trigger"
                  aria-expanded={openPopover === 'schedule'}
                  onClick={() =>
                    setOpenPopover((prev) =>
                      prev === 'schedule' ? null : 'schedule',
                    )
                  }
                >
                  <span className="main-reserve__date-main">
                    <img
                      src="/icons/schedule-icon.svg"
                      alt=""
                      aria-hidden="true"
                      className="main-reserve__schedule-icon"
                    />
                    <span className="main-reserve__dates">
                      {activeTab === 'lodge' ? (
                        <>
                          <span>{formatKoreanMonthDay(checkInDate)}</span>
                          <span aria-hidden="true">-</span>
                          <span>
                            {formatKoreanMonthDay(
                              checkOutDate || addDaysToIso(checkInDate, 1),
                            )}
                          </span>
                        </>
                      ) : (
                        <>
                          <span>{formatKoreanMonthDay(cellarDate)}</span>
                          <span aria-hidden="true">/</span>
                          <span>{cellarTime}</span>
                        </>
                      )}
                    </span>
                  </span>
                  <img
                    src="/icons/drop-down-icon.svg"
                    alt=""
                    aria-hidden="true"
                    className={`main-reserve__dropdown-icon ${openPopover === 'schedule'
                        ? 'main-reserve__dropdown-icon--open'
                        : ''
                      }`}
                  />
                </button>

                {openPopover === 'schedule' && (
                  <ScheduleDatePicker
                    mode={activeTab === 'cellar' ? 'single' : 'range'}
                    checkInDate={activeTab === 'cellar' ? cellarDate : checkInDate}
                    checkOutDate={activeTab === 'cellar' ? '' : checkOutDate}
                    selectedTime={cellarTime}
                    onChangeRange={(nextCheckIn, nextCheckOut) => {
                      setCheckInDate(nextCheckIn);
                      setCheckOutDate(nextCheckOut);
                    }}
                    onChangeSingle={(nextDate, nextTime) => {
                      setCellarDate(nextDate);
                      setCellarTime(nextTime);
                    }}
                    onClose={closePopover}
                  />
                )}
              </div>

              <img
                src="/icons/tab-line-icon.svg"
                alt=""
                aria-hidden="true"
                className="main-reserve__divider main-reserve__divider--after-schedule"
              />

              <div className="main-reserve__field" ref={guestsRef}>
                <span className="main-reserve__field-label">인원</span>

                <button
                  type="button"
                  className="main-reserve__trigger main-reserve__guest-trigger"
                  aria-expanded={openPopover === 'guests'}
                  onClick={() =>
                    setOpenPopover((prev) =>
                      prev === 'guests' ? null : 'guests',
                    )
                  }
                >
                  <span className="main-reserve__guest-main">
                    <img
                      src="/icons/person-icon.svg"
                      alt=""
                      aria-hidden="true"
                      className="main-reserve__person-icon"
                    />
                    <span className="main-reserve__guests">
                      <span>성인{adults}</span>
                      <span aria-hidden="true">/</span>
                      <span>아동{children}</span>
                    </span>
                  </span>
                  <img
                    src="/icons/drop-down-icon.svg"
                    alt=""
                    aria-hidden="true"
                    className={`main-reserve__dropdown-icon ${openPopover === 'guests'
                        ? 'main-reserve__dropdown-icon--open'
                        : ''
                      }`}
                  />
                </button>

                {openPopover === 'guests' && (
                  <div className="main-reserve__popover">
                    <div className="main-reserve__stepper-row">
                      <span className="main-reserve__stepper-title">성인</span>
                      <div className="main-reserve__stepper-controls">
                        <button
                          type="button"
                          className="main-reserve__stepper-btn"
                          disabled={adults <= 1}
                          aria-label="성인 인원 감소"
                          onClick={() => setAdults((v) => Math.max(1, v - 1))}
                        >
                          -
                        </button>
                        <span className="main-reserve__stepper-count">
                          {adults}
                        </span>
                        <button
                          type="button"
                          className="main-reserve__stepper-btn"
                          disabled={adults >= 6}
                          aria-label="성인 인원 증가"
                          onClick={() => setAdults((v) => Math.min(6, v + 1))}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="main-reserve__stepper-row">
                      <span className="main-reserve__stepper-title">아동</span>
                      <div className="main-reserve__stepper-controls">
                        <button
                          type="button"
                          className="main-reserve__stepper-btn"
                          disabled={children <= 0}
                          aria-label="아동 인원 감소"
                          onClick={() =>
                            setChildren((v) => Math.max(0, v - 1))
                          }
                        >
                          -
                        </button>
                        <span className="main-reserve__stepper-count">
                          {children}
                        </span>
                        <button
                          type="button"
                          className="main-reserve__stepper-btn"
                          disabled={children >= 4}
                          aria-label="아동 인원 증가"
                          onClick={() =>
                            setChildren((v) => Math.min(4, v + 1))
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="main-reserve__popover-done"
                      onClick={() => setOpenPopover(null)}
                    >
                      선택 완료
                    </button>
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              className="main-reserve__search-btn"
              onClick={closePopover}
            >
              <span className="main-reserve__search-label">Search</span>
              <img
                src="/icons/right-up-arrow.svg"
                alt=""
                aria-hidden="true"
                className="main-reserve__search-icon"
              />
            </button>
          </div>
        </div>
      </section>

      <section className="main-intro" ref={introRef} aria-label="테메노스 소개">
        <div className="main-intro__grid">
          <div className="main-intro__title-col">
            <h1
              className="main-intro__title"
              aria-label="Nothing More Than the Whispering Green."
            >
              {renderSplitLines(
                INTRO_TITLE_LINES,
                'main-intro__title-mask',
                'main-intro__title-line',
                'main-intro__title-char',
              )}
            </h1>
          </div>

          <div className="main-intro__media">
            <img
              src={INTRO_MAIN_IMAGE}
              alt="테메노스 건축과 숲 전경"
              className="main-intro__main-img"
            />
          </div>

          <div className="main-intro__content">
            <p className="main-intro__desc">
              {INTRO_DESC_LINES.map((line) => (
                <span key={line} className="main-intro__desc-line">
                  {line}
                </span>
              ))}
            </p>

            <ViewMoreButton href="#about" className="main-intro__more-btn" />

            <div className="main-intro__gallery">
              <div className="main-intro__gallery-frame">
                {INTRO_GALLERY_IMAGES.map((item, index) => (
                  <img
                    key={item.id}
                    src={item.src}
                    alt={item.alt}
                    aria-hidden={activeSlide !== index}
                    className={`main-intro__gallery-img ${activeSlide === index
                        ? 'main-intro__gallery-img--active'
                        : ''
                      }`}
                  />
                ))}
              </div>

              <div
                className="main-intro__anchors"
                role="tablist"
                aria-label="소개 이미지 선택"
              >
                {INTRO_GALLERY_IMAGES.map((item, index) => {
                  const isActive = activeSlide === index;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`이미지 ${index + 1} 보기`}
                      className={`main-intro__anchor ${isActive ? 'main-intro__anchor--active' : ''
                        }`}
                      onClick={() => setActiveSlide(index)}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ServiceScrollShowcase items={SERVICE_SECTIONS} />

      <section
        id="lodges"
        className="main-lodges"
        aria-label="THE LODGES"
      >
        <div className="main-lodges__header">
          <h2 className="main-lodges__title aboreto-regular">THE LODGES</h2>
          <p className="main-lodges__desc">
            서로 다른 자연의 풍경을 품은 세 가지 형태의 프라이빗 독채입니다.
            <br />
            계절의 변화를 온몸으로 마주하며 누구의 방해도 받지 않는 고요한 휴식을 누리고싶은 공간을 선택해보세요.
          </p>
        </div>

        <div className="main-lodges__band">
          <div className="main-lodges__band-bg" aria-hidden="true" />
          <div className="main-lodges__grid">
            {LODGE_CARDS.map((card) => (
              <LodgeCard
                key={card.id}
                className="main-lodges__card"
                imageSrc={card.imageSrc}
                imageAlt={card.imageAlt}
                title={card.name}
                features={card.features}
                price={card.price}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        id="experience"
        className="main-experience"
        ref={experienceRef}
        aria-label="EXPERIENCE BEYOND STAY"
      >
        <div className="main-experience__header">
          <h2 className="main-experience__title aboreto-regular">
            experience beyond stay
          </h2>
          <p className="main-experience__desc">
            머무는 시간을 넘어 몸과 마음의 감각을 깊이 깨우는 테메노스만의 웰니스 공간입니다.
          </p>
        </div>

        <div className="main-experience__grid">
          {EXPERIENCE_CARDS.map((card) => {
            const isCardActive = activeExperienceCard === card.id;
            return (
              <article
                key={card.id}
                className={`main-experience__card ${
                  isCardActive ? 'main-experience__card--active' : ''
                }`}
                onClick={() =>
                  setActiveExperienceCard((prev) =>
                    prev === card.id ? null : card.id,
                  )
                }
              >
                <img
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  className="main-experience__card-img"
                />
                <div
                  className="main-experience__card-scrim"
                  aria-hidden="true"
                />
                <div
                  className="main-experience__card-hover-gradient"
                  aria-hidden="true"
                />

                <div className="main-experience__card-overlay">
                  <div className="main-experience__card-title-wrap">
                    <span className="main-experience__card-category">
                      {card.category}
                    </span>
                    <h3 className="main-experience__card-title">
                      {card.title}
                    </h3>
                  </div>

                  <div className="main-experience__card-hover-detail">
                    <p className="main-experience__card-desc">
                      {card.descriptionLines.map((line, idx) => (
                        <span key={line}>
                          {line}
                          {idx < card.descriptionLines.length - 1 && <br />}
                        </span>
                      ))}
                    </p>
                    <a
                      href={card.href}
                      className="main-experience__card-more"
                      onClick={(e) => e.stopPropagation()}
                    >
                      view more →
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section
        className="main-banner"
        ref={bannerRef}
        aria-label="테메노스 초대 배너"
      >
        <div className="main-banner__inner">
          <h2 className="main-banner__title">
            자연이 허락한 가장 사적인 안식처,
            <br />
            테메노스로 당신을 초대합니다.
          </h2>
          <p className="main-banner__desc">
            사계절의 숲이 머무는 프라이빗 빌라에서 특별한 휴식을 계획해 보세요.
          </p>
          <div className="main-banner__actions">
            <a
              href="#reserve-box"
              className="main-banner__btn main-banner__btn--primary"
            >
              일정 및 객실 조회
            </a>
            <a
              href="#house"
              className="main-banner__btn main-banner__btn--outline"
            >
              서비스 보러가기
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
