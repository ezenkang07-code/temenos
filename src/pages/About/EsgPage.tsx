import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AboutKvSection } from './AboutKvSection';
import type { SubMenuPageProps } from './BrandStoryPage';
import './EsgPage.css';

gsap.registerPlugin(ScrollTrigger);

interface EsgSideItem {
  id: string;
  title: string;
  subtitle: string;
  descriptionLines: readonly string[];
}

const ESG_SIDE_ITEMS: readonly EsgSideItem[] = [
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
];

export function EsgPage(_props: SubMenuPageProps) {
  const sustainabilityRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sectionEl = sustainabilityRef.current;
    if (!sectionEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 95%',
            once: true,
          },
        });

        tl.from('.esg-sustainability__title', {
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
          )
          .from(
            '.esg-sustainability__visual',
            {
              y: 28,
              opacity: 0,
              duration: 0.95,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.42,
          )
          .from(
            '.esg-pillar__eyebrow, .esg-pillar__title, .esg-pillar__desc',
            {
              y: 18,
              opacity: 0,
              duration: 0.8,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.6,
          )
          .from(
            '.esg-pillar__side-item',
            {
              y: 16,
              opacity: 0,
              duration: 0.75,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.7,
          );
      },
      sectionEl,
    );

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
          <br />
          우리가 머무는 대지가 온전한 생명력을 이어갈 수 있도록 지속 가능한 쉼의
          기준을 제안합니다.
        </p>

        <div className="esg-sustainability__visual">
          <img
            src="/images/ESG-01.jpg"
            alt="TEMENOS Sustainability - Environment"
            className="esg-sustainability__visual-img"
          />
          <div className="esg-pillar__overlay">
            <div className="esg-pillar__eyebrow">
              <span>01</span>
              <span>Environment</span>
            </div>
            <h3 className="esg-pillar__title">
              대지를 거스르지 않는
              <br />
              건축과 순환
            </h3>
            <p className="esg-pillar__desc">
              자연 훼손을 최소화하고,
              <br />
              깊은 숲의 생태계를 그대로 지키는 실천입니다.
            </p>
          </div>

          <div className="esg-pillar__side">
            {ESG_SIDE_ITEMS.map((item) => (
              <div key={item.id} className="esg-pillar__side-item">
                <h4 className="esg-pillar__side-title">{item.title}</h4>
                <p className="esg-pillar__side-subtitle">{item.subtitle}</p>
                <p className="esg-pillar__side-desc">
                  {item.descriptionLines.map((line, idx) => (
                    <span key={line}>
                      {line}
                      {idx < item.descriptionLines.length - 1 && <br />}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
