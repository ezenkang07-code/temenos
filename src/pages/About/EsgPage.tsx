import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AboutKvSection } from './AboutKvSection';
import type { SubMenuPageProps } from './BrandStoryPage';
import './EsgPage.css';

gsap.registerPlugin(ScrollTrigger);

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
            alt="TEMENOS Sustainability"
            className="esg-sustainability__visual-img"
          />
        </div>
      </section>
    </main>
  );
}
