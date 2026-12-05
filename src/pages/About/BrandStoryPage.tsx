import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AboutKvSection, renderRevealChars } from './AboutKvSection';
import './BrandStoryPage.css';

gsap.registerPlugin(ScrollTrigger);

export interface SubMenuPageProps {
  onBackHome: () => void;
  onNavigate?: (path: string) => void;
}

interface ValueCardItem {
  id: string;
  number: string;
  title: string;
  imageSrc: string;
  hoverImageSrc?: string;
  imageAlt: string;
  detailParagraphs?: readonly (readonly string[])[];
  mobileDetailParagraphs?: readonly (readonly string[])[];
}

const VALUE_CARDS: readonly ValueCardItem[] = [
  {
    id: 'value-1',
    number: '01',
    title: 'Sacred Solitude',
    imageSrc: '/images/value-01.jpg',
    hoverImageSrc: '/images/value-hover-01.jpg',
    imageAlt: 'Sacred Solitude',
    detailParagraphs: [
      ['도심의 소음을 완전히 덜어내고,', '숲의 고요와 사적인 쉼만을 남겼습니다.'],
      ['9채의 한정된 공간 속에서', '온전한 침묵과 내면의 균형을 마주합니다.'],
    ],
  },
  {
    id: 'value-2',
    number: '02',
    title: 'Organic Alignment',
    imageSrc: '/images/value-02.jpg',
    hoverImageSrc: '/images/value-hover-02.jpg',
    imageAlt: 'Organic Alignment',
    detailParagraphs: [
      ['자연의 흐름에 맞춰 몸과 마음의 감각을 깨웁니다.'],
      [
        '바람과 흙의 숨결이 스미는 샬라(Shala)에서',
        '깊은 호흡과 치유의 시간을 제안합니다.',
      ],
    ],
  },
  {
    id: 'value-3',
    number: '03',
    title: 'Earthen Craft',
    imageSrc: '/images/value-03.jpg',
    hoverImageSrc: '/images/value-hover-03.jpg',
    imageAlt: 'Earthen Craft',
    detailParagraphs: [
      [
        '자연이 지닌 본연의 질감 속에서 시간이 흘러도',
        '변치 않는 안식을 전합니다.',
      ],
      [
        '가공되지 않은 원목과 자연석의 결을',
        '공간 곳곳에 정직하게 담아냈습니다.',
      ],
    ],
  },
  {
    id: 'value-4',
    number: '04',
    title: 'Mindful Nourishment',
    imageSrc: '/images/value-04.jpg',
    hoverImageSrc: '/images/value-hover-04.jpg',
    imageAlt: 'Mindful Nourishment',
    detailParagraphs: [
      ['대지의 생명력을 정갈한 미식과 차로 빚어냅니다.'],
      [
        '자생 발효차와 내추럴 와인이 머무는 셀러(Cellar)에서',
        '깊고 지속 가능한 미각의 여정을 선사합니다.',
      ],
    ],
    mobileDetailParagraphs: [
      ['대지의 생명력을 정갈한 미식과 차로 빚어냅니다.'],
      [
        '자생 발효차와 내추럴 와인이 머무는',
        '셀러(Cellar)에서 깊고 지속 가능한 미각의',
        '여정을 선사합니다.',
      ],
    ],
  },
];

function renderDetailParagraphs(
  cardId: string,
  paragraphs: readonly (readonly string[])[],
  variant: string,
) {
  return paragraphs.map((lines, pIdx) => (
    <p key={`${cardId}-${variant}-p-${pIdx}`}>
      {lines.map((line, lIdx) => (
        <span key={`${line}-${lIdx}`}>
          {line}
          {lIdx < lines.length - 1 && <br />}
        </span>
      ))}
    </p>
  ));
}

export function BrandStoryPage(_props: SubMenuPageProps) {
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const valuesRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const valuesEl = valuesRef.current;
    if (!valuesEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: valuesEl,
            start: 'top 80%',
            once: true,
          },
        });

        tl.from('.brand-values__title', {
          y: 26,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }).from(
          '.brand-values__card',
          {
            y: 32,
            opacity: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.18,
        );
      },
      valuesEl,
    );

    return () => mm.revert();
  }, []);

  return (
    <main className="brand-story">
      <AboutKvSection
        title="BRAND STORY"
        imageSrc="/images/Brand-story-kv.jpg"
        imageAlt="TEMENOS Brand Story 키비주얼"
        nextSectionRef={valuesRef}
      >
        <h2 className="brand-story__subtitle aboreto-regular">
          - Brand story -
        </h2>

        <div className="brand-story__copy">
          <p aria-label="테메노스(TEMENOS)는 고대 그리스어로 일상과 구별된 ‘온전한 쉼의 성역’을 뜻합니다.">
            <span aria-hidden="true">
              {renderRevealChars(
                '테메노스(TEMENOS)는 고대 그리스어로 일상과 구별된 ',
                'p1a',
              )}
              <br className="brand-story__copy-br-responsive" />
              <strong>{renderRevealChars('‘온전한 쉼의 성역’', 'p1b')}</strong>
              {renderRevealChars('을 뜻합니다.', 'p1c')}
            </span>
          </p>
          <p aria-label="도심의 피로와 복잡한 생각으로부터 선명한 경계를 긋고 들어서, 오직 나 자신에게만 집중할 수 있는 숲속의 안식처를 선사합니다.">
            <span aria-hidden="true">
              {renderRevealChars(
                '도심의 피로와 복잡한 생각으로부터 선명한 경계를 긋고 들어서, 오직 나 자신에게만 집중할 수 있는 숲속의 안식처를 선사합니다.',
                'p2',
              )}
            </span>
          </p>
          <p aria-label="고요가 머무는 스테이(Lodge), 숲과 함께 호흡하는 요가(Shala), 대지의 생명력을 담은 미식(Cellar)이 어우러져 비로소 본연의 숨을 되찾아줍니다.">
            <span aria-hidden="true">
              {renderRevealChars('고요가 머무는 ', 'p3a')}
              <strong>{renderRevealChars('스테이(Lodge)', 'p3b')}</strong>
              {renderRevealChars(', 숲과 함께 호흡하는 ', 'p3c')}
              <strong>{renderRevealChars('요가(Shala)', 'p3d')}</strong>
              {renderRevealChars(', 대지의 생명력을 담은 ', 'p3e')}
              <strong>{renderRevealChars('미식(Cellar)', 'p3f')}</strong>
              {renderRevealChars('이 어우러져', 'p3g')}
              <br />
              {renderRevealChars('비로소 본연의 숨을 되찾아줍니다.', 'p3h')}
            </span>
          </p>
          <p aria-label="문턱을 넘어서는 순간, 깊은 녹음이 품은 영원한 평온이 시작됩니다.">
            <span aria-hidden="true">
              {renderRevealChars(
                '문턱을 넘어서는 순간, 깊은 녹음이 품은 ',
                'p4a',
              )}
              <br className="brand-story__copy-br-responsive" />
              {renderRevealChars('영원한 평온이 시작됩니다.', 'p4b')}
            </span>
          </p>
        </div>
      </AboutKvSection>

      <section
        className="brand-values"
        ref={valuesRef}
        aria-label="What we value"
      >
        <h2 className="brand-values__title aboreto-regular">What we value</h2>

        <div
          className={`brand-values__grid ${
            hoveredCardId ? 'brand-values__grid--expanded' : ''
          }`}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') {
              setHoveredCardId(null);
            }
          }}
        >
          {VALUE_CARDS.map((card) => {
            const isExpanded = hoveredCardId === card.id;
            const isShrunk =
              hoveredCardId !== null && hoveredCardId !== card.id;

            return (
              <article
                key={card.id}
                className={`brand-values__card ${
                  isExpanded ? 'brand-values__card--expanded' : ''
                } ${isShrunk ? 'brand-values__card--shrunk' : ''}`}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') {
                    setHoveredCardId(card.id);
                  }
                }}
                onClick={() => {
                  if (
                    !window.matchMedia('(hover: hover)').matches ||
                    window.innerWidth <= 1024
                  ) {
                    setHoveredCardId((prev) =>
                      prev === card.id ? null : card.id,
                    );
                  }
                }}
              >
                <img
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  className="brand-values__card-img"
                />
                {card.hoverImageSrc && (
                  <img
                    src={card.hoverImageSrc}
                    alt=""
                    aria-hidden="true"
                    className="brand-values__card-img brand-values__card-img--hover"
                  />
                )}
                <div className="brand-values__card-scrim" aria-hidden="true" />
                <div
                  className="brand-values__card-hover-gradient"
                  aria-hidden="true"
                />
                <div className="brand-values__card-overlay">
                  <h3 className="brand-values__card-title aboreto-regular">
                    {card.title}
                  </h3>

                  {card.detailParagraphs && (
                    <div
                      className="brand-values__card-detail"
                      aria-hidden={!isExpanded}
                    >
                      <div
                        className={`brand-values__card-detail-desktop ${
                          card.mobileDetailParagraphs
                            ? 'brand-values__card-detail-desktop--has-mobile'
                            : ''
                        }`}
                      >
                        {renderDetailParagraphs(
                          card.id,
                          card.detailParagraphs,
                          'desktop',
                        )}
                      </div>
                      {card.mobileDetailParagraphs && (
                        <div className="brand-values__card-detail-mobile">
                          {renderDetailParagraphs(
                            card.id,
                            card.mobileDetailParagraphs,
                            'mobile',
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  <span className="brand-values__card-num aboreto-regular">
                    {card.number}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
