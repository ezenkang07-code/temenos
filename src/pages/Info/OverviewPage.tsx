import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AboutKvSection } from '../About/AboutKvSection';
import type { SubMenuPageProps } from '../About/BrandStoryPage';
import './OverviewPage.css';

gsap.registerPlugin(ScrollTrigger);

interface OverviewMetaRow {
  label: string;
  value: string;
}

interface OverviewFacilityItem {
  id: string;
  title: string;
  imageSrc?: string;
  imageAlt: string;
  descriptionLines: readonly string[];
  metaRows: readonly OverviewMetaRow[];
}

const OVERVIEW_FACILITIES: readonly OverviewFacilityItem[] = [
  {
    id: 'swimming-pool',
    title: 'Swimming Pool',
    imageSrc: '/images/overview-pool.jpg',
    imageAlt: 'Swimming Pool',
    descriptionLines: [
      '사계절 내내 여유롭게 즐길 수 있는',
      '프라이빗 온수풀입니다.',
    ],
    metaRows: [
      { label: '운영 시간', value: '06:00 – 22:00' },
      { label: '시설 위치', value: '3층 (외부)' },
      { label: '이용 대상', value: '투숙객 전용' },
      { label: '이용 안내', value: '수모, 타월 무료 이용' },
    ],
  },
  {
    id: 'fitness',
    title: 'Fitness',
    imageSrc: '/images/overview-fitness.jpg',
    imageAlt: 'Fitness',
    descriptionLines: [
      '자연을 바라보며 건강한 에너지를',
      '채우는 운동 공간입니다.',
    ],
    metaRows: [
      { label: '운영 시간', value: '24시간' },
      { label: '시설 위치', value: '1층' },
      { label: '이용 대상', value: '투숙객 전용' },
      { label: '이용 안내', value: '타월 무료 이용' },
    ],
  },
  {
    id: 'premium-spa',
    title: 'Premium Spa',
    imageSrc: '/images/overview-spa.jpg',
    imageAlt: 'Premium Spa',
    descriptionLines: [
      '지친 몸과 마음에 깊은 휴식을 선사하는',
      '웰니스 공간입니다.',
    ],
    metaRows: [
      { label: '운영 시간', value: '10:00 - 22:00' },
      { label: '시설 위치', value: '2층' },
      { label: '이용 대상', value: '투숙객 및 외부 고객' },
      { label: '이용 안내', value: '사전 예약 필수' },
    ],
  },
  {
    id: 'forest-trail',
    title: 'Forest Trail',
    imageSrc: '/images/overview-trail.jpg',
    imageAlt: 'Forest Trail',
    descriptionLines: [
      '울창한 숲속을 거닐며 온전한 쉼을 누리는',
      '힐링 코스입니다.',
    ],
    metaRows: [
      { label: '운영 시간', value: '06:00 - 18:00' },
      { label: '시설 위치', value: '1층(외부)' },
      { label: '이용 대상', value: '투숙객 전용' },
      { label: '이용 안내', value: '맨발 흙길 타월 제공 X' },
    ],
  },
];

export function OverviewPage(_props: SubMenuPageProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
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

        tl.from('.overview-experience__title', {
          y: 24,
          opacity: 0,
          duration: 0.85,
          delay: 0.15,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }).from(
          '.overview-experience__desc',
          {
            y: 22,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.28,
        );

        const facilityEls = gsap.utils.toArray<HTMLElement>(
          '.overview-facility',
          sectionEl,
        );
        facilityEls.forEach((cardEl, idx) => {
          gsap.from(cardEl, {
            y: 28,
            opacity: 0,
            duration: 0.9,
            delay: (idx % 2) * 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: cardEl,
              start: 'top 90%',
              once: true,
            },
          });
        });
      },
      sectionEl,
    );

    return () => mm.revert();
  }, []);

  return (
    <main className="overview-page">
      <AboutKvSection
        title="OVERVIEW"
        imageSrc="/images/overview-kv.jpg"
        imageAlt="TEMENOS Overview 키비주얼"
        scrollShrink={false}
      />

      <section
        className="overview-experience"
        ref={sectionRef}
        aria-label="experience beyond stay"
      >
        <header className="overview-experience__header">
          <h2 className="overview-experience__title aboreto-regular">
            experience beyond stay
          </h2>
          <p className="overview-experience__desc">
            머무는 시간을 넘어 몸과 마음의 감각을 깊이 깨우는
            <br className="overview-experience__mobile-break" />{' '}
            테메노스만의 웰니스 공간입니다.
          </p>
        </header>

        <div className="overview-facilities__grid">
          {OVERVIEW_FACILITIES.map((facility) => (
            <article key={facility.id} className="overview-facility">
              <div className="overview-facility__media">
                {facility.imageSrc && (
                  <img
                    src={facility.imageSrc}
                    alt={facility.imageAlt}
                    className="overview-facility__img"
                  />
                )}
              </div>

              <div className="overview-facility__body">
                <div className="overview-facility__intro">
                  <h3 className="overview-facility__title aboreto-regular">
                    {facility.title}
                  </h3>
                  <p className="overview-facility__desc">
                    {facility.descriptionLines.map((line, idx) => (
                      <span key={`${line}-${idx}`}>
                        {line}
                        {idx < facility.descriptionLines.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                </div>

                <dl className="overview-facility__meta">
                  {facility.metaRows.map((row) => (
                    <div key={row.label} className="overview-facility__meta-row">
                      <dt className="overview-facility__meta-label">
                        {row.label}
                      </dt>
                      <dd className="overview-facility__meta-value">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
