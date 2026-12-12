import { Fragment, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AboutKvSection } from '../About/AboutKvSection';
import type { SubMenuPageProps } from '../About';
import './ShalaPage.css';

gsap.registerPlugin(ScrollTrigger);

const SHALA_PARAGRAPHS: readonly (readonly string[])[] = [
  [
    "산스크리트어로 '집'이자 '배움과 수련의 성소'를 뜻하는 샬라(SHALA)는,",
    '울창한 숲과 온전히 맞닿아 호흡하는 테메노스만의',
    '프라이빗 웰니스 공간입니다.',
  ],
  [
    '사방을 감싼 통창 너머로 아침의 옅은 안개와 나뭇잎을 스치는 바람 소리가 경계 없이',
    '스며들어, 공간에 발을 들이는 순간부터 몸과 마음의 긴장이 자연스럽게 이완됩니다.',
    '가공되지 않은 원목 마루의 따뜻한 온기 위에서 오직 나 자신의 호흡에만 귀를 기울이는',
    '고요한 정화의 시간을 시작해 보세요.',
  ],
];

const SHALA_INTRO_ITEMS = [
  {
    number: '01',
    imageSrc: '/images/shala01.jpg',
    imageAlt: 'TEMENOS SHALA 야외 수련 데크',
    columnClass: 'shala-intro__item--col2',
    mediaClass: 'shala-intro__media--566-700',
  },
  {
    number: '02',
    imageSrc: '/images/shala02.jpg',
    imageAlt: 'TEMENOS SHALA 사운드 및 명상 공간',
    columnClass: 'shala-intro__item--col3',
    mediaClass: 'shala-intro__media--567-450',
  },
] as const;

const SHALA_WELLNESS_PARAGRAPHS: readonly (readonly string[])[] = [
  [
    '진정한 휴식은 모든 것을 멈추는 순간이 아니라, 나 자신에게 온전히 집중하는 순간부터',
    '시작됩니다. 테메노스는 자연과 조화를 이루는 공간 안에서 몸과 마음의 감각을 섬세하게',
    '깨우는 웰니스 경험을 제안합니다. 숲을 마주한 샬라에서 이어지는 요가는 부드러운',
    '움직임을 통해 일상에 쌓인 긴장을 덜어내고, 자신의 몸이 전하는 작은 변화에 귀를',
    '기울이도록 이끕니다.',
  ],
  [
    '여기에 싱잉볼의 깊고 은은한 울림이 더해지면 공간은 한층 고요해집니다.',
    '소리의 잔향을 따라 자연스럽게 호흡을 가다듬고, 복잡했던 생각을 잠시 내려놓으며',
    '오롯이 현재에 머무는 시간을 경험할 수 있습니다. 숲의 빛과 바람, 나무의 온기,',
    '그리고 나지막이 울려퍼지는 소리가 하나의 풍경이 되는 곳. 테메노스의 웰니스는 단순한',
    '활동을 넘어 일상에서 잊고 지냈던 자신만의 리듬을 되찾는 특별한 경험을 선사합니다.',
  ],
];

const SHALA_WELLNESS_MOBILE_PARAGRAPHS: readonly (readonly string[])[] = [
  [
    '진정한 휴식은 모든 것을 멈추는 순간이 아니라,',
    '나 자신에게 온전히 집중하는 순간부터 시작됩니다.',
    '테메노스는 자연과 조화를 이루는 공간 안에서 몸과 마음의',
    '감각을 섬세하게 깨우는 웰니스 경험을 제안합니다.',
  ],
  [
    '숲을 마주한 샬라에서 이어지는 요가는',
    '부드러운 움직임을 통해 일상에 쌓인 긴장을 덜어내고,',
    '자신의 몸이 전하는 작은 변화에 귀를 기울이도록 이끕니다.',
  ],
  [
    '여기에 싱잉볼의 깊고 은은한 울림이 더해지면',
    '공간은 한층 고요해집니다. 소리의 잔향을 따라 자연스럽게',
    '호흡을 가다듬고, 복잡했던 생각을 잠시 내려놓으며',
    '오롯이 현재에 머무는 시간을 경험할 수 있습니다.',
  ],
  [
    '숲의 빛과 바람, 나무의 온기, 그리고 나지막이 울려퍼지는',
    '소리가 하나의 풍경이 되는 곳. 테메노스의 웰니스는',
    '단순한 활동을 넘어 일상에서 잊고 지냈던',
    '자신만의 리듬을 되찾는 특별한 경험을 선사합니다.',
  ],
];

interface ShalaFigureProps {
  number: string;
  imageSrc: string;
  imageAlt: string;
  mediaClass: string;
  wrapperClass: string;
  caption?: string;
  captionClassName?: string;
}

function renderMultilineText(lines: readonly string[]) {
  return lines.map((line, lineIndex) => (
    <Fragment key={lineIndex}>
      {line}
      {lineIndex < lines.length - 1 && (
        <>
          {' '}
          <br />
        </>
      )}
    </Fragment>
  ));
}

function ShalaFigure({
  number,
  imageSrc,
  imageAlt,
  mediaClass,
  wrapperClass,
  caption,
  captionClassName = '',
}: ShalaFigureProps) {
  return (
    <div className={wrapperClass}>
      <span className="shala-intro__number">{number}</span>
      <div className={`shala-intro__media ${mediaClass}`}>
        <img src={imageSrc} alt={imageAlt} className="shala-intro__img" />
      </div>
      {caption ? (
        <p className={`shala-wellness__caption ${captionClassName}`}>
          {caption}
        </p>
      ) : null}
    </div>
  );
}

const SHALA_TITLE_CHARS = 'SHALA'.split('');

export function ShalaPage(_props: SubMenuPageProps) {
  const pageRef = useRef<HTMLElement | null>(null);
  const introRef = useRef<HTMLElement | null>(null);
  const wellnessRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const pageEl = pageRef.current;
    const introEl = introRef.current;
    const wellnessEl = wellnessRef.current;
    if (!pageEl || !introEl || !wellnessEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 1025px)',
        canAnimate: '(prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const { isDesktop, canAnimate } = context.conditions ?? {};
        if (!canAnimate) return;

        // 1. Intro section: character rise + editorial clip-path curtain reveal
        const introTl = gsap.timeline({
          scrollTrigger: {
            trigger: introEl,
            start: 'top 88%',
            once: true,
          },
        });

        introTl
          .from('.shala-intro__title-char', {
            yPercent: 115,
            rotateX: -32,
            filter: 'blur(5px)',
            opacity: 0,
            duration: 1.0,
            stagger: 0.045,
            ease: 'expo.out',
            clearProps: 'transform,opacity,filter',
          })
          .from(
            '.shala-intro__desc',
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
          )
          .from(
            '.shala-intro__item .shala-intro__number',
            {
              x: -16,
              letterSpacing: '0.25em',
              opacity: 0,
              duration: 0.75,
              stagger: 0.16,
              ease: 'power2.out',
              clearProps: 'transform,opacity,letterSpacing',
            },
            0.14,
          )
          .from(
            '.shala-intro__item .shala-intro__media',
            {
              y: 34,
              clipPath: 'inset(0% 0% 100% 0%)',
              duration: 1.15,
              stagger: 0.18,
              ease: 'power3.out',
              clearProps: 'transform,clipPath',
            },
            0.18,
          );

        // 2. Wellness section: opposing clip-path curtains + masked paragraph reveal
        const wellnessTl = gsap.timeline({
          scrollTrigger: {
            trigger: wellnessEl,
            start: 'top 84%',
            once: true,
          },
        });

        wellnessTl
          .from('.shala-wellness__media-col--left .shala-intro__number', {
            x: -14,
            letterSpacing: '0.25em',
            opacity: 0,
            duration: 0.75,
            ease: 'power2.out',
            clearProps: 'transform,opacity,letterSpacing',
          })
          .from(
            '.shala-wellness__media-col--left .shala-intro__media',
            {
              y: 36,
              clipPath: 'inset(100% 0% 0% 0%)',
              duration: 1.15,
              ease: 'power3.out',
              clearProps: 'transform,clipPath',
            },
            0.08,
          )
          .from(
            '.shala-wellness__caption',
            {
              x: -18,
              clipPath: 'inset(0% 100% 0% 0%)',
              opacity: 0,
              duration: 0.8,
              ease: 'power2.out',
              clearProps: 'transform,opacity,clipPath',
            },
            0.42,
          )
          .from(
            '.shala-wellness__desc',
            {
              y: 24,
              clipPath: 'inset(0% 0% 100% 0%)',
              opacity: 0,
              duration: 0.95,
              stagger: 0.16,
              ease: 'power3.out',
              clearProps: 'transform,opacity,clipPath',
            },
            0.18,
          )
          .from(
            '.shala-wellness__media-col--right .shala-intro__number',
            {
              x: -14,
              letterSpacing: '0.25em',
              opacity: 0,
              duration: 0.75,
              ease: 'power2.out',
              clearProps: 'transform,opacity,letterSpacing',
            },
            0.24,
          )
          .from(
            '.shala-wellness__media-col--right .shala-intro__media',
            {
              y: 34,
              clipPath: 'inset(0% 0% 100% 0%)',
              duration: 1.15,
              ease: 'power3.out',
              clearProps: 'transform,clipPath',
            },
            0.28,
          );

        // 3. Inner photography vertical scrub parallax across all Shala frames
        const mediaFrames = gsap.utils.toArray<HTMLElement>('.shala-intro__media');
        mediaFrames.forEach((frame) => {
          const img = frame.querySelector('.shala-intro__img');
          if (!img) return;

          gsap.fromTo(
            img,
            { yPercent: -5, scale: 1.1 },
            {
              yPercent: 5,
              scale: 1.1,
              ease: 'none',
              scrollTrigger: {
                trigger: frame,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.15,
                invalidateOnRefresh: true,
              },
            },
          );
        });

        // 4. Desktop asymmetric column depth scrub
        if (isDesktop) {
          gsap.fromTo(
            '.shala-intro__item--col2',
            { y: 0 },
            {
              y: -20,
              ease: 'none',
              scrollTrigger: {
                trigger: introEl,
                start: 'top 25%',
                end: 'bottom top',
                scrub: 1.3,
                invalidateOnRefresh: true,
              },
            },
          );

          gsap.fromTo(
            '.shala-intro__item--col3',
            { y: 0 },
            {
              y: 36,
              ease: 'none',
              scrollTrigger: {
                trigger: introEl,
                start: 'top 25%',
                end: 'bottom top',
                scrub: 1.3,
                invalidateOnRefresh: true,
              },
            },
          );

          gsap.fromTo(
            '.shala-wellness__text',
            { y: 20 },
            {
              y: -22,
              ease: 'none',
              scrollTrigger: {
                trigger: wellnessEl,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.25,
                invalidateOnRefresh: true,
              },
            },
          );

          gsap.fromTo(
            '.shala-wellness__media-col--right',
            { y: -16 },
            {
              y: 36,
              ease: 'none',
              scrollTrigger: {
                trigger: wellnessEl,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.25,
                invalidateOnRefresh: true,
              },
            },
          );
        }
      },
      pageEl,
    );

    return () => mm.revert();
  }, []);

  return (
    <main ref={pageRef} className="shala-page">
      <AboutKvSection
        title="SHALA"
        imageSrc="/images/shala-kv.jpg"
        imageAlt="TEMENOS SHALA 키비주얼"
        scrollShrink={false}
      />

      <section ref={introRef} className="shala-intro" aria-label="SHALA 공간 소개">
        <div className="shala-intro__grid">
          <div className="shala-intro__text">
            <h2 className="shala-intro__title" aria-label="SHALA">
              <span className="shala-intro__title-line" aria-hidden="true">
                {SHALA_TITLE_CHARS.map((char, idx) => (
                  <span key={idx} className="shala-intro__title-char">
                    {char}
                  </span>
                ))}
              </span>
            </h2>
            {SHALA_PARAGRAPHS.map((lines, paragraphIndex) => (
              <p key={paragraphIndex} className="shala-intro__desc">
                {renderMultilineText(lines)}
              </p>
            ))}
          </div>

          {SHALA_INTRO_ITEMS.map((item) => (
            <ShalaFigure
              key={item.number}
              number={item.number}
              imageSrc={item.imageSrc}
              imageAlt={item.imageAlt}
              mediaClass={item.mediaClass}
              wrapperClass={`shala-intro__item ${item.columnClass}`}
            />
          ))}
        </div>
      </section>

      <section
        ref={wellnessRef}
        className="shala-wellness"
        aria-label="SHALA 웰니스 프로그램"
      >
        <div className="shala-wellness__grid">
          <ShalaFigure
            number="03"
            imageSrc="/images/shala03.jpg"
            imageAlt="TEMENOS SHALA 요가 및 싱잉볼 명상"
            mediaClass="shala-intro__media--567-700"
            wrapperClass="shala-wellness__media-col shala-wellness__media-col--left"
            caption="*투숙객 전용 서비스"
            captionClassName="shala-wellness__caption--desktop"
          />

          <div className="shala-wellness__text">
            {SHALA_WELLNESS_PARAGRAPHS.map((lines, paragraphIndex) => (
              <p
                key={paragraphIndex}
                className="shala-wellness__desc shala-wellness__desc--desktop"
              >
                {renderMultilineText(lines)}
              </p>
            ))}
            {SHALA_WELLNESS_MOBILE_PARAGRAPHS.map((lines, paragraphIndex) => (
              <p
                key={`mobile-${paragraphIndex}`}
                className="shala-wellness__desc shala-wellness__desc--mobile"
              >
                {renderMultilineText(lines)}
              </p>
            ))}
          </div>

          <ShalaFigure
            number="04"
            imageSrc="/images/shala04.jpg"
            imageAlt="TEMENOS SHALA 사운드 테라피 및 명상"
            mediaClass="shala-intro__media--567-450"
            wrapperClass="shala-wellness__media-col shala-wellness__media-col--right"
            caption="*투숙객 전용 서비스"
            captionClassName="shala-wellness__caption--mobile"
          />
        </div>
      </section>
    </main>
  );
}
