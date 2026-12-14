import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AboutKvSection } from '../About/AboutKvSection';
import type { SubMenuPageProps } from '../About';
import './CellarPage.css';

gsap.registerPlugin(ScrollTrigger);

interface CellarDetailRow {
  label: string;
  value: string | readonly string[];
}

interface CellarCardData {
  id: string;
  title: string;
  descriptionLines: readonly string[];
  mobileDescriptionLines: readonly string[];
  hours: readonly CellarDetailRow[];
  info: readonly CellarDetailRow[];
  imageSrc: string;
  imageAlt: string;
}

const CELLAR_INTRO_LINES = [
  '이곳에서는 일상의 분주함을 잠시 내려놓고 식사의 속도를 천천히 늦춰보세요.',
  '소중한 사람과 마주 앉아 나누는 대화, 창밖의 풍경을 바라보는 짧은 침묵, 그리고 은은한 조명 아래 이어지는 여유로운 시간까지',
  '모두 하나의 소중한 경험이 됩니다. 음식의 맛을 넘어 공간의 분위기와 함께하는 순간까지 깊이 음미하는 곳.',
  '테메노스의 다이닝 바에서 오직 이곳에서만 누릴 수 있는 특별한 여유를 경험해 보세요.',
] as const;

const CELLAR_INTRO_MOBILE_PARAGRAPHS: readonly (readonly string[])[] = [
  [
    '이곳에서는 일상의 분주함을 잠시 내려놓고',
    '식사의 속도를 천천히 늦춰보세요.',
    '소중한 사람과 마주 앉아 나누는 대화,',
    '창밖의 풍경을 바라보는 짧은 침묵,',
    '그리고 은은한 조명 아래 이어지는 여유로운 시간까지',
    '모두 하나의 소중한 경험이 됩니다.',
  ],
  [
    '음식의 맛을 넘어 공간의 분위기와 함께하는',
    '순간까지 깊이 음미하는 곳.',
  ],
  [
    '테메노스의 다이닝과 바에서 오직 이곳에서만',
    '누릴 수 있는 특별한 여유를 경험해 보세요.',
  ],
];

const CELLAR_SLIDES: readonly CellarCardData[] = [
  {
    id: 'main-cellar',
    title: 'MAIN CELLAR',
    descriptionLines: [
      '테메노스의 메인 다이닝 공간입니다.',
      '아침의 신선한 팜투테이블 조식부터 소믈리에가',
      '큐레이션한 와인 페어링 디너 코스까지,',
      '자연의 리듬을 오감으로 경험하는',
      '식탁을 제안합니다.',
    ],
    mobileDescriptionLines: [
      '테메노스의 메인 다이닝 공간입니다.',
      '아침의 신선한 팜투테이블 조식부터',
      '소믈리에가 큐레이션한 와인 페어링',
      '디너 코스까지, 자연의 리듬을',
      '오감으로 경험하는 식탁을 제안합니다.',
    ],
    hours: [
      { label: 'Breakfast', value: '07:30 - 10:30' },
      { label: 'Lunch', value: '12:00 - 14:30' },
      { label: 'Dinner', value: '18:00 - 21:30' },
    ],
    info: [
      { label: 'Location', value: 'Cellar 하우스 2층' },
      { label: 'Capacity', value: '40석' },
      { label: 'Information', value: '사전 예약 권장' },
    ],
    imageSrc: '/images/cellar-01.jpg',
    imageAlt: 'TEMENOS MAIN CELLAR 다이닝 공간',
  },
  {
    id: 'amber-lounge',
    title: 'The Amber Lounge',
    descriptionLines: [
      '셀러 하우스 1층의 올데이 라운지입니다.',
      '스페셜티 커피와 향긋한 야생화 블렌딩 티,',
      '제철 과일을 곁들인 정갈한 디저트 및 가벼운',
      '브런치와 함께 여유로운 오후의 휴식을',
      '만끽하실 수 있습니다.',
    ],
    mobileDescriptionLines: [
      '셀러 하우스 1층의 올데이 라운지입니다.',
      '스페셜티 커피와 향긋한 야생화 블렌딩 티,',
      '제철 과일을 곁들인 정갈한 디저트 및',
      '가벼운 브런치와 함께 여유로운 오후의 휴식을',
      '만끽하실 수 있습니다.',
    ],
    hours: [{ label: 'Hours', value: '10:00 - 20:00' }],
    info: [
      { label: 'Location', value: 'Cellar 하우스 1층 로비' },
      { label: 'Capacity', value: '30석' },
      {
        label: 'Information',
        value: ['커피, 티', '디저트', '간단한 브런치'],
      },
    ],
    imageSrc: '/images/cellar-02.jpg',
    imageAlt: 'TEMENOS The Amber Lounge 공간',
  },
  {
    id: 'botanica',
    title: 'botanica',
    descriptionLines: [
      '셀러 하우스 최상층의 프라이빗 바입니다.',
      '테메노스 숲에서 채집한 야생 허브와',
      '보태니컬 재료를 우린 시그니처 칵테일,',
      '엄선된 내추럴 와인과 함께 깊은 밤의 정적 속에서',
      '사적인 여운을 즐겨보세요.',
    ],
    mobileDescriptionLines: [
      '셀러 하우스 최상층의 프라이빗 바입니다.',
      '테메노스 숲에서 채집한 야생 허브와',
      '보태니컬 재료를 우린 시그니처 칵테일,',
      '엄선된 내추럴 와인과 함께 깊은 밤의 정적 속에서',
      '사적인 여운을 즐겨보세요.',
    ],
    hours: [{ label: 'Hours', value: '18:00 - 02:00' }],
    info: [
      { label: 'Location', value: 'Cellar 하우스 최상층' },
      { label: 'Capacity', value: '25석' },
      {
        label: 'Information',
        value: ['성인 고객 전용', '사전 예약 권장'],
      },
    ],
    imageSrc: '/images/cellar-03.jpg',
    imageAlt: 'TEMENOS botanica 프라이빗 바 공간',
  },
];

function renderMultilineLines(
  lines: readonly string[],
  lineClassName?: string,
) {
  return lines.map((line, index) => (
    <Fragment key={index}>
      {lineClassName ? <span className={lineClassName}>{line}</span> : line}
      {index < lines.length - 1 && (
        <>
          {' '}
          <br />
        </>
      )}
    </Fragment>
  ));
}

function CellarDetailList({
  rows,
  className,
}: {
  rows: readonly CellarDetailRow[];
  className: string;
}) {
  return (
    <dl className={`cellar-card__list ${className}`}>
      {rows.map((row) => (
        <div key={row.label} className="cellar-card__row">
          <dt className="cellar-card__label">{row.label}</dt>
          <dd className="cellar-card__value">
            {Array.isArray(row.value)
              ? renderMultilineLines(row.value)
              : row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function CellarCardContent({ card }: { card: CellarCardData }) {
  return (
    <>
      <div className="cellar-card__header">
        <h3 className="cellar-card__title">{card.title}</h3>
        <p className="cellar-card__desc cellar-card__desc--desktop">
          {renderMultilineLines(card.descriptionLines)}
        </p>
        <p className="cellar-card__desc cellar-card__desc--mobile">
          {renderMultilineLines(card.mobileDescriptionLines)}
        </p>
      </div>

      <div className="cellar-card__divider" aria-hidden="true" />

      <CellarDetailList rows={card.hours} className="cellar-card__list--hours" />
      <CellarDetailList rows={card.info} className="cellar-card__list--info" />
    </>
  );
}

interface SlideState {
  activeIndex: number;
  prevIndex: number | null;
  dir: 1 | -1;
  seq: number;
}

const CELLAR_TITLE_CHARS = 'CELLAR'.split('');

export function CellarPage(_props: SubMenuPageProps) {
  const [slideState, setSlideState] = useState<SlideState>({
    activeIndex: 0,
    prevIndex: null,
    dir: 1,
    seq: 0,
  });
  const pageRef = useRef<HTMLElement | null>(null);
  const introRef = useRef<HTMLElement | null>(null);
  const spacesRef = useRef<HTMLElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const currentCard =
    CELLAR_SLIDES[slideState.activeIndex] ?? CELLAR_SLIDES[0];
  const prevCard =
    slideState.prevIndex !== null
      ? (CELLAR_SLIDES[slideState.prevIndex] ?? null)
      : null;

  const stepSlide = (dir: 1 | -1) => {
    setSlideState((prev) => {
      const nextIndex = Math.max(
        0,
        Math.min(CELLAR_SLIDES.length - 1, prev.activeIndex + dir),
      );
      if (nextIndex === prev.activeIndex) return prev;
      return {
        activeIndex: nextIndex,
        prevIndex: prev.activeIndex,
        dir,
        seq: prev.seq + 1,
      };
    });
  };

  const isAtStart = slideState.activeIndex === 0;
  const isAtEnd = slideState.activeIndex === CELLAR_SLIDES.length - 1;

  const goToSlide = (targetIndex: number) => {
    setSlideState((prev) => {
      if (targetIndex === prev.activeIndex) return prev;
      return {
        activeIndex: targetIndex,
        prevIndex: prev.activeIndex,
        dir: targetIndex > prev.activeIndex ? 1 : -1,
        seq: prev.seq + 1,
      };
    });
  };

  useEffect(() => {
    const pageEl = pageRef.current;
    const introEl = introRef.current;
    const spacesEl = spacesRef.current;
    if (!pageEl || !introEl || !spacesEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const introTl = gsap.timeline({
          scrollTrigger: {
            trigger: introEl,
            start: 'top 88%',
            once: true,
          },
        });

        introTl
          .from('.cellar-intro__title-char', {
            yPercent: 115,
            rotateX: -32,
            filter: 'blur(5px)',
            opacity: 0,
            duration: 1.0,
            stagger: 0.04,
            ease: 'expo.out',
            clearProps: 'transform,opacity,filter',
          })
          .from(
            '.cellar-intro__desc',
            {
              y: 22,
              clipPath: 'inset(0% 0% 100% 0%)',
              opacity: 0,
              duration: 0.9,
              stagger: 0.14,
              ease: 'power3.out',
              clearProps: 'transform,opacity,clipPath',
            },
            0.16,
          );

        const spacesTl = gsap.timeline({
          scrollTrigger: {
            trigger: spacesEl,
            start: 'top 84%',
            once: true,
          },
        });

        spacesTl
          .from('.cellar-spaces__row', {
            y: 34,
            clipPath: 'inset(0% 0% 10% 0%)',
            opacity: 0,
            duration: 1.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity,clipPath',
          })
          .from(
            '.cellar-spaces__nav--prev',
            {
              x: -16,
              opacity: 0,
              duration: 0.7,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            },
            0.35,
          )
          .from(
            '.cellar-spaces__nav--next',
            {
              x: 16,
              opacity: 0,
              duration: 0.7,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            },
            0.35,
          );
      },
      pageEl,
    );

    return () => mm.revert();
  }, []);

  useLayoutEffect(() => {
    if (slideState.seq === 0) return;
    const carouselEl = carouselRef.current;
    if (!carouselEl) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSlideState((prev) =>
        prev.seq === slideState.seq && prev.prevIndex !== null
          ? { ...prev, prevIndex: null }
          : prev,
      );
      return;
    }

    const dir = slideState.dir;
    const currentSeq = slideState.seq;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setSlideState((prev) =>
            prev.seq === currentSeq ? { ...prev, prevIndex: null } : prev,
          );
        },
      });

      const currentImg = carouselEl.querySelector('.cellar-spaces__img--current');
      const prevPane = carouselEl.querySelector('.cellar-card__pane--prev');
      const currentPane = carouselEl.querySelector('.cellar-card__pane--current');

      if (currentImg) {
        tl.fromTo(
          currentImg,
          {
            clipPath:
              dir > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)',
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.8,
            ease: 'power2.inOut',
            clearProps: 'clipPath',
          },
          0,
        );
      }

      if (prevPane) {
        tl.to(
          prevPane,
          {
            x: -dir * 22,
            opacity: 0,
            duration: 0.24,
            ease: 'power2.in',
          },
          0,
        );
      }

      if (currentPane) {
        const title = currentPane.querySelector('.cellar-card__title');
        const descriptions = currentPane.querySelectorAll('.cellar-card__desc');
        const divider = currentPane.querySelector('.cellar-card__divider');
        const rows = currentPane.querySelectorAll('.cellar-card__row');

        if (title) {
          tl.from(
            title,
            {
              x: dir * 22,
              opacity: 0,
              duration: 0.55,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.26,
          );
        }

        if (descriptions.length > 0) {
          tl.from(
            descriptions,
            {
              x: dir * 16,
              opacity: 0,
              duration: 0.52,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.32,
          );
        }

        if (divider) {
          tl.from(
            divider,
            {
              scaleX: 0,
              duration: 0.58,
              ease: 'expo.out',
              clearProps: 'transform',
            },
            0.36,
          );
        }

        if (rows.length > 0) {
          tl.from(
            rows,
            {
              x: dir * 12,
              opacity: 0,
              duration: 0.48,
              stagger: 0.04,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            },
            0.38,
          );
        }
      }
    }, carouselEl);

    return () => ctx.revert();
  }, [slideState.seq, slideState.dir]);

  return (
    <main ref={pageRef} className="cellar-page">
      <AboutKvSection
        title="CELLAR"
        imageSrc="/images/cellar-kv.jpg"
        imageAlt="TEMENOS CELLAR 키비주얼"
        scrollShrink={false}
      />

      <section ref={introRef} className="cellar-intro" aria-label="CELLAR 소개">
        <h2 className="cellar-intro__title" aria-label="CELLAR">
          <span className="cellar-intro__title-line" aria-hidden="true">
            {CELLAR_TITLE_CHARS.map((char, idx) => (
              <span key={idx} className="cellar-intro__title-char">
                {char}
              </span>
            ))}
          </span>
        </h2>
        <p className="cellar-intro__desc cellar-intro__desc--desktop">
          {renderMultilineLines(CELLAR_INTRO_LINES, 'cellar-intro__desc-line')}
        </p>
        {CELLAR_INTRO_MOBILE_PARAGRAPHS.map((lines, index) => (
          <p
            key={`mobile-${index}`}
            className="cellar-intro__desc cellar-intro__desc--mobile"
          >
            {renderMultilineLines(lines, 'cellar-intro__desc-line')}
          </p>
        ))}
      </section>

      <section
        ref={spacesRef}
        className="cellar-spaces"
        aria-label="CELLAR 공간 안내"
      >
        <div ref={carouselRef} className="cellar-spaces__carousel">
          <button
            type="button"
            className="cellar-spaces__nav cellar-spaces__nav--prev"
            aria-label="이전 다이닝 공간"
            disabled={isAtStart}
            onClick={() => stepSlide(-1)}
          >
            <img
              src="/icons/slide-icon.svg"
              alt=""
              aria-hidden="true"
              width={11}
              height={17}
              className="cellar-spaces__nav-icon"
            />
          </button>

          <div className="cellar-spaces__row">
            <article className="cellar-card" aria-label={currentCard.title}>
              {CELLAR_SLIDES.map((slide) => (
                <div
                  key={`sizer-${slide.id}`}
                  className="cellar-card__sizer"
                  aria-hidden="true"
                >
                  <CellarCardContent card={slide} />
                </div>
              ))}

              {prevCard ? (
                <div
                  key={`prev-${prevCard.id}-${slideState.seq}`}
                  className="cellar-card__pane cellar-card__pane--prev"
                  aria-hidden="true"
                >
                  <CellarCardContent card={prevCard} />
                </div>
              ) : null}

              <div
                key={`curr-${currentCard.id}-${slideState.seq}`}
                className="cellar-card__pane cellar-card__pane--current"
              >
                <CellarCardContent card={currentCard} />
              </div>
            </article>

            <div className="cellar-spaces__media">
              {CELLAR_SLIDES.map((slide, idx) => {
                const isCurrent = idx === slideState.activeIndex;
                const isPrev = idx === slideState.prevIndex;
                const roleClass = isCurrent
                  ? 'cellar-spaces__img--current'
                  : isPrev
                    ? 'cellar-spaces__img--prev'
                    : 'cellar-spaces__img--idle';

                return (
                  <img
                    key={slide.id}
                    src={slide.imageSrc}
                    alt={isCurrent ? slide.imageAlt : ''}
                    aria-hidden={!isCurrent}
                    className={`cellar-spaces__img ${roleClass}`}
                  />
                );
              })}
            </div>
          </div>

          <div
            className="cellar-spaces__anchors"
            role="tablist"
            aria-label="다이닝 공간 선택"
          >
            {CELLAR_SLIDES.map((slide, idx) => {
              const isActive = idx === slideState.activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`${slide.title} 보기`}
                  className={`cellar-spaces__anchor ${
                    isActive ? 'cellar-spaces__anchor--active' : ''
                  }`}
                  onClick={() => goToSlide(idx)}
                />
              );
            })}
          </div>

          <button
            type="button"
            className="cellar-spaces__nav cellar-spaces__nav--next"
            aria-label="다음 다이닝 공간"
            disabled={isAtEnd}
            onClick={() => stepSlide(1)}
          >
            <img
              src="/icons/slide-icon.svg"
              alt=""
              aria-hidden="true"
              width={11}
              height={17}
              className="cellar-spaces__nav-icon cellar-spaces__nav-icon--next"
            />
          </button>
        </div>
      </section>
    </main>
  );
}
