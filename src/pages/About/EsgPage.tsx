import { useEffect, useRef, type CSSProperties } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AboutKvSection } from './AboutKvSection';
import type { SubMenuPageProps } from './BrandStoryPage';
import './EsgPage.css';

gsap.registerPlugin(ScrollTrigger);

interface EsgSideItem {
  id: string;
  title: string;
  subtitle?: string;
  descriptionLines: readonly string[];
}

interface EsgPillar {
  id: string;
  imageSrc: string;
  imageAlt: string;
  eyebrowNumber?: string;
  eyebrowLabel?: string;
  titleLines?: readonly string[];
  descriptionLines?: readonly string[];
  sideBg?: string;
  sideHoverBg?: string;
  sideItems: readonly EsgSideItem[];
}

const ESG_PILLARS: readonly EsgPillar[] = [
  {
    id: 'environment',
    imageSrc: '/images/ESG-01.jpg',
    imageAlt: 'TEMENOS Sustainability - Environment',
    eyebrowNumber: '01',
    eyebrowLabel: 'Environment',
    titleLines: ['대지를 거스르지 않는', '건축과 순환'],
    descriptionLines: [
      '자연 훼손을 최소화하고,',
      '깊은 숲의 생태계를 그대로 지키는 실천입니다.',
    ],
    sideItems: [
      {
        id: 'geothermal',
        title: 'Geothermal & Clean Energy Cycle',
        subtitle: '지열 및 청정 에너지 순환',
        descriptionLines: [
          '사계절 온수 스파와 히노끼 바스는 땅속의 온기를 활용하는 친환경 지열',
          '히트펌프 시스템으로 가동되어 탄소 배출을 획기적으로 줄입니다.',
        ],
      },
      {
        id: 'zero-plastic',
        title: 'Zero-Plastic & Circular Amenities',
        subtitle: '제로 플라스틱 & 순환형 어메니티',
        descriptionLines: [
          '욕실에는 도자기 장인이 빚은 리필형 세라믹 용기와 생분해 대나무 칫솔,',
          '유기농 고체 샴푸바, 천연 린넨 로브만을 비치합니다.',
        ],
      },
      {
        id: 'low-impact',
        title: 'Low-Impact Timber & Stone Architecture',
        subtitle: '저영향 목조·자연석 건축',
        descriptionLines: [
          '주변 나무를 베어내지 않고 지형의 능선을 따라 필로티/지형 순응형 설계를',
          '채택했습니다. 화학 마감재를 배제한 친환경 FSC 인증 원목과 인근 지역의',
          '자연석을 사용하여 세월이 흐를수록 자연으로 환원되는 공간을 짓습니다.',
        ],
      },
    ],
  },
  {
    id: 'social',
    imageSrc: '/images/ESG-02.jpg',
    imageAlt: 'TEMENOS Sustainability - Social',
    eyebrowNumber: '02',
    eyebrowLabel: 'Social',
    titleLines: ['지역과 함께 짓는', '온전한 연대'],
    descriptionLines: [
      '리조트가 들어선 가평/양평 지역 사회의',
      '자원을 존중하고 상생하는 모델입니다.',
    ],
    sideItems: [
      {
        id: 'farm-to-table',
        title: '로컬 제철 식자재와 Farm-to-Table',
        descriptionLines: [
          '셀러(Cellar)에서 선보이는 다이닝 코스와 조식 바스켓의 식자재 85%',
          '이상을 반경 30km 이내의 친환경 유기농 농가와 직거래합니다.',
          '계절마다 지역 다원과 협업해 빚어내는 자생 덖음 발효차를 통해 지역',
          '농가의 안정적인 판로와 식문화를 보존합니다.',
        ],
      },
      {
        id: 'local-artisans',
        title: '지역 장인 및 웰니스 인재 육성',
        descriptionLines: [
          '도예가, 목공예가 등 지역 예술가들과 협업하여 객실 소품 및 다도 기물을',
          '제작합니다. 지역 주민을 대상으로 웰니스 호스피탈리티 및 숲 해설가 교육을',
          '지원하여 정규직 컨시어지로 함께합니다.',
        ],
      },
      {
        id: 'forest-fund',
        title: 'Forest Preservation Fund | 3% 숲 보존 펀드',
        descriptionLines: [
          '고객의 객실 예약 금액 중 3%는 수도권 맑은 물 공급원인 인근 상수원',
          '보호 구역 및 잣나무 숲 생태계 보존 기금으로 자동 기부됩니다.',
        ],
      },
    ],
  },
  {
    id: 'governance',
    imageSrc: '/images/ESG-03.jpg',
    imageAlt: 'TEMENOS Sustainability - Governance',
    eyebrowNumber: '03',
    eyebrowLabel: 'Governance',
    titleLines: ['자연의 정적을 지키는', '정직한 기준'],
    descriptionLines: [
      '이윤 극대화를 위한 무리한 확장을 지양하고,',
      '고유의 가치를 지키는 투명한 운영 철학입니다.',
    ],
    sideBg: 'rgba(193, 188, 158, 0.3)',
    sideHoverBg: 'rgba(193, 188, 158, 0.5)',
    sideItems: [
      {
        id: 'strict-cap',
        title: 'Strict 10-Key Cap',
        subtitle: '철저한 하루 9팀 정원제',
        descriptionLines: [
          '숲과 대지가 자연 치유력을 유지하고 오버투어리즘으로 오염되지 않도록,',
          '하루 최대 투숙 객실을 9채로 제한하는 정원제를 철저히 준수합니다.',
        ],
      },
      {
        id: 'transparent-sourcing',
        title: 'Transparent Sourcing',
        subtitle: '정직한 출처 공개',
        descriptionLines: [
          '객실의 원목 산지, 샬라(Shala)의 천연 아로마 오일, 셀러의 내추럴 와인과',
          '식자재 이력을 웹사이트와 웰컴 북을 통해 투명하게 공개합니다.',
        ],
      },
      {
        id: 'mindful-rest',
        title: 'Mindful Rest for Staff',
        subtitle: '직원을 위한 웰니스 노동 환경',
        descriptionLines: [
          '고객에게 온전한 평온을 전달하기 위해, 호텔리어와 요가 지도자 등 전 직원의',
          '번아웃을 예방하는 주 4일 집중 휴식 근무제 및 정기 웰니스 리트릿',
          '제도를 운영합니다.',
        ],
      },
    ],
  },
];

function renderLines(lines: readonly string[]) {
  return lines.map((line, idx) => (
    <span key={`${line}-${idx}`}>
      {line}
      {idx < lines.length - 1 && (
        <>
          {' '}
          <br />
        </>
      )}
    </span>
  ));
}

interface EsgMetricItem {
  id: string;
  startValue: number;
  targetValue: number;
  suffix?: string;
  labelLines: readonly string[];
  descriptionLines: readonly string[];
  mobileDescriptionLines?: readonly string[];
}

const ESG_METRICS: readonly EsgMetricItem[] = [
  {
    id: 'limited-keys',
    startValue: 0,
    targetValue: 9,
    labelLines: ['Limited Keys', '하루 한정 독채 수'],
    descriptionLines: [
      '자연 부하를 최소화 하기 위해',
      '하루 투숙 인원을 엄격하게 제한.',
    ],
    mobileDescriptionLines: [
      '자연 부하를 최소화 하기 위해 하루 투숙 인원을',
      '엄격하게 제한.',
    ],
  },
  {
    id: 'plastic-zero',
    startValue: 100,
    targetValue: 0,
    suffix: '%',
    labelLines: ['Plastic Zero', '일회용 플라스틱 사용률'],
    descriptionLines: [
      '일회용 플라스틱을 전면 배제하고',
      '천연 생분해 자재를 사용.',
    ],
  },
  {
    id: 'local-sourcing',
    startValue: 0,
    targetValue: 85,
    suffix: '%',
    labelLines: ['Local Sourcing', '로컬 식자재 비율'],
    descriptionLines: [
      'Cellar, 조식에 반경 30km 이내',
      '친환경 농가 직거래 재료 사용.',
    ],
    mobileDescriptionLines: [
      'Cellar, 조식에 반경 30km 이내 친환경 농가 직거래',
      '재료 사용.',
    ],
  },
  {
    id: 'earth-return',
    startValue: 0,
    targetValue: 3,
    suffix: '%',
    labelLines: ['Earth Return', '숲 생태계 보존 기금'],
    descriptionLines: [
      '모든 수익의 일부는 수도권',
      '상수원 및 숲 보존을 위해 환원.',
    ],
  },
];

export function EsgPage(_props: SubMenuPageProps) {
  const sustainabilityRef = useRef<HTMLElement | null>(null);
  const metricsRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sectionEl = sustainabilityRef.current;
    if (!sectionEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const headerTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 95%',
            once: true,
          },
        });

        headerTl
          .from('.esg-sustainability__title', {
            y: 24,
            opacity: 0,
            duration: 0.85,
            delay: 0.15,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          })
          .from(
            '.esg-sustainability__desc',
            {
              y: 22,
              opacity: 0,
              duration: 0.85,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.3,
          );

        const cards = gsap.utils.toArray<HTMLElement>(
          '.esg-sustainability__visual',
          sectionEl,
        );

        cards.forEach((cardEl) => {
          const cardTl = gsap.timeline({
            scrollTrigger: {
              trigger: cardEl,
              start: 'top 88%',
              once: true,
            },
          });

          cardTl.from(cardEl, {
            y: 28,
            opacity: 0,
            duration: 0.95,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });

          const leftItems = cardEl.querySelectorAll(
            '.esg-pillar__eyebrow, .esg-pillar__title, .esg-pillar__desc',
          );
          if (leftItems.length > 0) {
            cardTl.from(
              leftItems,
              {
                y: 18,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              },
              0.2,
            );
          }

          const sideItems = cardEl.querySelectorAll('.esg-pillar__side-item');
          if (sideItems.length > 0) {
            cardTl.from(
              sideItems,
              {
                y: 16,
                opacity: 0,
                duration: 0.75,
                stagger: 0.1,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              },
              0.28,
            );
          }
        });
      },
      sectionEl,
    );

    const metricsEl = metricsRef.current;
    if (metricsEl) {
      mm.add(
        '(prefers-reduced-motion: no-preference)',
        () => {
          const isMobileViewport = window.matchMedia(
            '(max-width: 640px)',
          ).matches;
          const valueEls = Array.from(
            metricsEl.querySelectorAll<HTMLElement>('.esg-metrics__value'),
          );

          valueEls.forEach((el, idx) => {
            const item = ESG_METRICS[idx];
            if (item) {
              el.textContent = `${item.startValue}${item.suffix ?? ''}`;
            }
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: metricsEl,
              start: isMobileViewport ? 'top 90%' : 'top 85%',
              once: true,
            },
          });

          tl.from('.esg-metrics__eyebrow', {
            y: 20,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }).from(
            '.esg-metrics__card',
            {
              y: 24,
              opacity: 0,
              duration: 0.85,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.15,
          );

          valueEls.forEach((el, idx) => {
            const item = ESG_METRICS[idx];
            if (!item) return;
            const suffix = item.suffix ?? '';
            const proxy = { val: item.startValue };

            tl.to(
              proxy,
              {
                val: item.targetValue,
                duration: isMobileViewport ? 1.8 : 2.2,
                ease: 'power2.out',
                onUpdate: () => {
                  el.textContent = `${Math.round(proxy.val)}${suffix}`;
                },
                onComplete: () => {
                  el.textContent = `${item.targetValue}${suffix}`;
                },
              },
              0.15 + idx * 0.1,
            );
          });

          return () => {
            valueEls.forEach((el, idx) => {
              const item = ESG_METRICS[idx];
              if (item) {
                el.textContent = `${item.targetValue}${item.suffix ?? ''}`;
              }
            });
          };
        },
        metricsEl,
      );
    }

    return () => mm.revert();
  }, []);

  return (
    <main className="esg-page">
      <AboutKvSection
        title="ESG"
        imageSrc="/images/ESG-kv.jpg"
        imageAlt="TEMENOS ESG 키비주얼"
        scrollShrink={false}
      />

      <section
        className="esg-sustainability"
        ref={sustainabilityRef}
        aria-label="Sustainability"
      >
        <h2 className="esg-sustainability__title aboreto-regular">
          Sustainability
        </h2>
        <p className="esg-sustainability__desc">
          테메노스는 자연을 소비의 대상으로 바라보지 않습니다. 원시림의 지형을
          그대로 보존한 건축부터 지역 농가와의 깊은 연대까지,
          {' '}
          <br />
          우리가 머무는 대지가 온전한 생명력을 이어갈 수 있도록 지속 가능한 쉼의
          기준을 제안합니다.
        </p>

        {ESG_PILLARS.map((pillar) => (
          <div key={pillar.id} className="esg-sustainability__visual">
            <img
              src={pillar.imageSrc}
              alt={pillar.imageAlt}
              className="esg-sustainability__visual-img"
            />
            {(pillar.eyebrowNumber ||
              pillar.titleLines ||
              pillar.descriptionLines) && (
              <div className="esg-pillar__overlay">
                {(pillar.eyebrowNumber || pillar.eyebrowLabel) && (
                  <div className="esg-pillar__eyebrow">
                    {pillar.eyebrowNumber && <span>{pillar.eyebrowNumber}</span>}
                    {pillar.eyebrowLabel && <span>{pillar.eyebrowLabel}</span>}
                  </div>
                )}
                {pillar.titleLines && (
                  <h3 className="esg-pillar__title">
                    {renderLines(pillar.titleLines)}
                  </h3>
                )}
                {pillar.descriptionLines && (
                  <p className="esg-pillar__desc">
                    {renderLines(pillar.descriptionLines)}
                  </p>
                )}
              </div>
            )}

            <div
              className="esg-pillar__side"
              style={
                pillar.sideBg || pillar.sideHoverBg
                  ? ({
                      ...(pillar.sideBg
                        ? { '--esg-side-bg': pillar.sideBg }
                        : {}),
                      ...(pillar.sideHoverBg
                        ? { '--esg-side-hover-bg': pillar.sideHoverBg }
                        : {}),
                    } as CSSProperties)
                  : undefined
              }
            >
              {pillar.sideItems.map((item) => (
                <div key={item.id} className="esg-pillar__side-item">
                  <h4 className="esg-pillar__side-title">{item.title}</h4>
                  {item.subtitle && (
                    <p className="esg-pillar__side-subtitle">{item.subtitle}</p>
                  )}
                  <p className="esg-pillar__side-desc">
                    {renderLines(item.descriptionLines)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section
        className="esg-metrics"
        ref={metricsRef}
        aria-label="04 Key Metrics"
      >
        <div className="esg-metrics__inner">
          <div className="esg-metrics__eyebrow">
            <span>04</span>
            <span>Key Metrics</span>
          </div>

          <div className="esg-metrics__grid">
            {ESG_METRICS.map((metric) => (
              <div key={metric.id} className="esg-metrics__card">
                <span className="esg-metrics__value aboreto-regular">
                  {metric.targetValue}
                  {metric.suffix ?? ''}
                </span>
                <p className="esg-metrics__label">
                  {renderLines(metric.labelLines)}
                </p>
                {metric.mobileDescriptionLines ? (
                  <>
                    <p className="esg-metrics__desc esg-metrics__desc--desktop">
                      {renderLines(metric.descriptionLines)}
                    </p>
                    <p className="esg-metrics__desc esg-metrics__desc--mobile">
                      {renderLines(metric.mobileDescriptionLines)}
                    </p>
                  </>
                ) : (
                  <p className="esg-metrics__desc">
                    {renderLines(metric.descriptionLines)}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
