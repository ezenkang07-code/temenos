import { useEffect, useRef, type ReactNode, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './AboutKvSection.css';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function renderRevealChars(text: string, keyPrefix: string) {
  return Array.from(text).map((char, index) =>
    char === ' ' ? (
      ' '
    ) : (
      <span key={`${keyPrefix}-${index}`} className="about-kv__copy-char">
        {char}
      </span>
    ),
  );
}

export interface AboutKvSectionProps {
  title: string;
  imageSrc: string;
  imageAlt: string;
  scrollShrink?: boolean;
  animateIntro?: boolean;
  nextSectionRef?: RefObject<HTMLElement | null>;
  children?: ReactNode;
}

export function AboutKvSection({
  title,
  imageSrc,
  imageAlt,
  scrollShrink = true,
  animateIntro = true,
  nextSectionRef,
  children,
}: AboutKvSectionProps) {
  const kvRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const introRef = useRef<HTMLDivElement | null>(null);
  const hasIntro = Boolean(children);

  useEffect(() => {
    const kvEl = kvRef.current;
    const stickyEl = stickyRef.current;
    const introEl = introRef.current;
    const nextSectionEl = nextSectionRef?.current ?? null;
    if (!kvEl || !stickyEl || (!animateIntro && !scrollShrink)) return;

    const mm = gsap.matchMedia();

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        const rootStyles = getComputedStyle(document.documentElement);
        const mainFontColor =
          rootStyles.getPropertyValue('--main-font-color').trim() || '#20201d';
        const mutedCopyColor = 'rgba(32, 32, 29, 0.22)';

        if (animateIntro) {
          const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

          introTl
            .from('.about-kv__img', {
              scale: 1.07,
              duration: 1.6,
              ease: 'power2.out',
              clearProps: 'transform',
            })
            .from(
              '.about-kv__title-line',
              {
                letterSpacing: '0.1em',
                duration: 1.25,
                ease: 'expo.out',
                clearProps: 'letterSpacing',
              },
              0.05,
            )
            .from(
              '.about-kv__title-char',
              {
                yPercent: 100,
                opacity: 0,
                filter: 'blur(8px)',
                duration: 1.05,
                stagger: { each: 0.03, from: 'center' },
                ease: 'expo.out',
                clearProps: 'transform,opacity,filter',
              },
              0.05,
            );
        }

        const getHeaderHeight = () => {
          const val = parseFloat(rootStyles.getPropertyValue('--header-height'));
          return Number.isNaN(val) ? 80 : val;
        };

        const getInitialWidth = () => stickyEl.clientWidth;

        const getInitialHeight = () => {
          const w = window.innerWidth;
          if (w <= 640) {
            return Math.min(280, Math.max(220, Math.round(window.innerHeight * 0.3)));
          }
          if (w <= 1024) {
            return Math.min(340, Math.max(260, Math.round(window.innerHeight * 0.34)));
          }
          return Math.min(450, Math.max(280, Math.round((w * 450) / 1920)));
        };

        const getTargetWidth = () => {
          const sideMargin = parseFloat(
            rootStyles.getPropertyValue('--layout-side-margin'),
          );
          const margin = Number.isNaN(sideMargin) ? 80 : sideMargin;
          return Math.min(1760, window.innerWidth - margin * 2);
        };

        const getTargetHeight = () => {
          if (window.innerWidth >= 1280) return 300;
          return Math.max(180, Math.round((getTargetWidth() * 300) / 1760));
        };

        const isMobileViewport = window.innerWidth <= 768;

        const getStageDropY = () => 80;

        if (!scrollShrink) {
          return undefined;
        }

        const updateNextSectionMargin = () => {
          if (!nextSectionEl || !introEl) return;
          const settledBottom =
            getStageDropY() + getTargetHeight() + 40 + introEl.offsetHeight;
          const remaining = stickyEl.clientHeight - settledBottom;
          const desiredGap =
            window.innerWidth <= 640
              ? 56
              : window.innerWidth <= 1024
                ? 72
                : 120;
          const nextMarginTop =
            remaining > 0 ? desiredGap - remaining : desiredGap;
          nextSectionEl.style.marginTop = `${Math.round(nextMarginTop)}px`;
        };

        updateNextSectionMargin();
        ScrollTrigger.addEventListener('refreshInit', updateNextSectionMargin);

        const updatePinState = () => {
          const kvRect = kvEl.getBoundingClientRect();
          const stickyHeight = stickyEl.offsetHeight || window.innerHeight;
          if (kvRect.top <= 0 && kvRect.bottom > stickyHeight) {
            stickyEl.classList.add('about-kv__sticky--fixed');
            stickyEl.classList.remove('about-kv__sticky--bottom');
          } else if (kvRect.bottom <= stickyHeight) {
            stickyEl.classList.remove('about-kv__sticky--fixed');
            stickyEl.classList.add('about-kv__sticky--bottom');
          } else {
            stickyEl.classList.remove(
              'about-kv__sticky--fixed',
              'about-kv__sticky--bottom',
            );
          }
        };

        updatePinState();
        window.addEventListener('scroll', updatePinState, { passive: true });
        window.addEventListener('resize', updatePinState, { passive: true });

        const shrinkTl = gsap.timeline({
          scrollTrigger: {
            trigger: kvEl,
            start: () => `top ${getHeaderHeight() - 20}px`,
            toggleActions: 'play none none reverse',
          },
        });

        shrinkTl
          .to(
            '.about-kv__overlay',
            {
              opacity: 0,
              y: -20,
              duration: 0.45,
              ease: 'power2.out',
            },
            0,
          )
          .to(
            '.about-kv__scrim',
            {
              opacity: 0,
              duration: 0.5,
              ease: 'power2.out',
            },
            0,
          )
          .fromTo(
            '.about-kv__frame',
            {
              width: getInitialWidth,
              height: getInitialHeight,
            },
            {
              width: getTargetWidth,
              height: getTargetHeight,
              duration: 0.9,
              ease: 'power3.inOut',
            },
            0,
          )
          .fromTo(
            '.about-kv__stage',
            { y: 0 },
            {
              y: getStageDropY,
              duration: 0.9,
              ease: 'power3.inOut',
            },
            0,
          );

        if (introEl) {
          shrinkTl.fromTo(
            introEl,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: 'power3.out',
            },
            0.35,
          );

          const copyTl = gsap.timeline({
            scrollTrigger: {
              trigger: kvEl,
              start: () => `top ${getHeaderHeight()}px`,
              end: 'bottom bottom',
              scrub: isMobileViewport ? true : 1.2,
            },
          });

          copyTl.fromTo(
            '.about-kv__copy-char',
            { color: mutedCopyColor },
            {
              color: mainFontColor,
              duration: 0.06,
              stagger: { amount: 0.7, from: 'start' },
              ease: 'none',
            },
            0,
          );
        }

        return () => {
          window.removeEventListener('scroll', updatePinState);
          window.removeEventListener('resize', updatePinState);
          stickyEl.classList.remove(
            'about-kv__sticky--fixed',
            'about-kv__sticky--bottom',
          );
          ScrollTrigger.removeEventListener('refreshInit', updateNextSectionMargin);
          if (nextSectionEl) {
            nextSectionEl.style.marginTop = '';
          }
        };
      },
      kvEl,
    );

    return () => mm.revert();
  }, [animateIntro, hasIntro, nextSectionRef, scrollShrink]);

  return (
    <section
      className={`about-kv ${
        scrollShrink ? (hasIntro ? '' : 'about-kv--kv-only') : 'about-kv--static'
      }`}
      ref={kvRef}
      aria-label={title}
    >
      <div className="about-kv__sticky" ref={stickyRef}>
        <div className="about-kv__stage">
          <div className="about-kv__frame">
            <img src={imageSrc} alt={imageAlt} className="about-kv__img" />
            <div className="about-kv__scrim" aria-hidden="true" />
            <div className="about-kv__overlay">
              <h1 className="about-kv__title aboreto-regular" aria-label={title}>
                <span className="about-kv__title-mask" aria-hidden="true">
                  <span className="about-kv__title-line">
                    {Array.from(title).map((char, index) => (
                      <span
                        key={`${title}-${index}`}
                        className="about-kv__title-char"
                      >
                        {char === ' ' ? '\u00A0' : char}
                      </span>
                    ))}
                  </span>
                </span>
              </h1>
            </div>
          </div>

          {children && (
            <div className="about-kv__intro" ref={introRef}>
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
