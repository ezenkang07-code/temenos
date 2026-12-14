import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ViewMoreButton } from '../commons';
import './ServiceScrollShowcase.css';

export interface ServiceSectionItem {
  id: string;
  title: string;
  lines: readonly string[];
  mobileLines?: readonly string[];
  href: string;
  imageSrc: string;
  imageAlt: string;
}

interface ServiceScrollShowcaseProps {
  items: readonly ServiceSectionItem[];
  onNavigate?: (path: string) => void;
}

const SMALL_IMAGE_SCALE = 865 / 1163;
const CARD_GAP_PX = 48;
const DAMPING_SPEED = 9.5;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function easeSectionProgress(rawRatio: number, maxIndex: number): number {
  if (maxIndex <= 0) return 0;
  const scaled = clamp(rawRatio, 0, 1) * maxIndex;
  const base = Math.floor(scaled);
  if (base >= maxIndex) return maxIndex;

  const local = scaled - base;
  const plateau = 0.08;
  if (local <= plateau) return base;
  if (local >= 1 - plateau) return base + 1;

  const t = (local - plateau) / (1 - plateau * 2);
  const smoother = t * t * t * (t * (t * 6 - 15) + 10);
  return base + smoother;
}

export function ServiceScrollShowcase({
  items,
  onNavigate,
}: ServiceScrollShowcaseProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const textRefs = useRef<Array<HTMLDivElement | null>>([]);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const handleMoreClick = (
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    href: string,
  ) => {
    if (onNavigate && href.startsWith('/')) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  useEffect(() => {
    const maxIndex = Math.max(0, items.length - 1);
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let currentProgress = 0;
    let targetProgress = 0;
    let lastActiveIndex = 0;
    let lastFrameTime = 0;
    let rafId = 0;

    const applyVisuals = (p: number) => {
      const nearest = Math.round(p);
      if (nearest !== lastActiveIndex) {
        lastActiveIndex = nearest;
        setActiveIndex(nearest);
      }

      items.forEach((_, index) => {
        const delta = index - p;
        const absDelta = Math.abs(delta);

        const textEl = textRefs.current[index];
        if (textEl) {
          const textOpacity = clamp(1 - absDelta * 1.5, 0, 1);
          const textY = delta * 24;
          textEl.style.opacity = String(textOpacity);
          textEl.style.transform = `translate3d(0, ${textY}px, 0)`;
          textEl.style.pointerEvents =
            nearest === index && textOpacity > 0.45 ? 'auto' : 'none';
        }

        const cardEl = cardRefs.current[index];
        if (cardEl) {
          const scaleFactor = clamp(absDelta, 0, 1);
          const scale = 1 - (1 - SMALL_IMAGE_SCALE) * scaleFactor;
          const cardOpacity = clamp(1.35 - absDelta * 0.35, 0, 1);
          const originY = delta < 0 ? 'bottom' : 'top';
          const translateY = `calc(${delta * 100}% + ${delta * CARD_GAP_PX}px)`;

          cardEl.style.opacity = String(cardOpacity);
          cardEl.style.zIndex = String(items.length - Math.round(absDelta));
          cardEl.style.transformOrigin = `center ${originY}`;
          cardEl.style.transform = `translate3d(0, ${translateY}, 0) scale(${scale})`;
        }
      });
    };

    const readTargetProgress = () => {
      const el = containerRef.current;
      const stickyEl = stickyRef.current;
      if (!el || !stickyEl || maxIndex === 0) return 0;
      const rect = el.getBoundingClientRect();
      const stickyHeight = stickyEl.offsetHeight;
      const stickyTop = parseFloat(window.getComputedStyle(stickyEl).top) || 0;
      const scrollableDistance = el.offsetHeight - stickyHeight;
      if (scrollableDistance <= 0) return 0;
      const rawRatio = clamp((stickyTop - rect.top) / scrollableDistance, 0, 1);
      return easeSectionProgress(rawRatio, maxIndex);
    };

    const tick = (now: number) => {
      const dt = lastFrameTime ? Math.min(0.05, (now - lastFrameTime) / 1000) : 1 / 60;
      lastFrameTime = now;

      if (reducedMotion) {
        currentProgress = targetProgress;
      } else {
        const blend = 1 - Math.exp(-dt * DAMPING_SPEED);
        currentProgress += (targetProgress - currentProgress) * blend;
      }

      const remaining = Math.abs(targetProgress - currentProgress);
      if (remaining < 0.0004) {
        currentProgress = targetProgress;
        applyVisuals(currentProgress);
        rafId = 0;
        lastFrameTime = 0;
        return;
      }

      applyVisuals(currentProgress);
      rafId = window.requestAnimationFrame(tick);
    };

    const handleScrollOrResize = () => {
      targetProgress = readTargetProgress();
      if (rafId === 0) {
        lastFrameTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    targetProgress = readTargetProgress();
    currentProgress = targetProgress;
    applyVisuals(currentProgress);

    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [items]);

  return (
    <div id="house" className="service-showcase" ref={containerRef}>
      {/* Desktop Sticky Scroll Showcase */}
      <div className="service-showcase__desktop">
        <div className="service-showcase__sticky" ref={stickyRef}>
          <div className="service-showcase__inner">
            <div className="service-showcase__text-col">
              {items.map((item, index) => (
                <div
                  key={item.id}
                  ref={(el) => {
                    textRefs.current[index] = el;
                  }}
                  className="service-showcase__text-panel"
                  aria-hidden={activeIndex !== index}
                >
                  <h2 className="service-showcase__title aboreto-regular">
                    {item.title}
                  </h2>
                  <p className="service-showcase__desc">
                    {item.lines.map((line, lineIdx) => (
                      <span key={line}>
                        {line}
                        {lineIdx < item.lines.length - 1 && (
                          <>
                            {' '}
                            <br />
                          </>
                        )}
                      </span>
                    ))}
                  </p>
                  <ViewMoreButton
                    href={item.href}
                    className="service-showcase__more-btn"
                    onClick={(e) => handleMoreClick(e, item.href)}
                  />
                </div>
              ))}
            </div>

            <div className="service-showcase__stage">
              {items.map((item, index) => (
                <div
                  key={item.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className="service-showcase__card"
                >
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    className="service-showcase__img"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tablet & Mobile Vertical Stack */}
      <div className="service-showcase__mobile">
        {items.map((item) => (
          <section
            key={item.id}
            id={`${item.id}-mobile`}
            className="service-showcase__mobile-item"
            aria-label={item.title}
          >
            <div className="service-showcase__mobile-content">
              <h2 className="service-showcase__title aboreto-regular">
                {item.title}
              </h2>
              <div className="service-showcase__mobile-desc-row">
                <p className="service-showcase__desc">
                  {(item.mobileLines ?? item.lines).map(
                    (line, lineIdx, arr) => (
                      <span key={line}>
                        {line}
                        {lineIdx < arr.length - 1 && (
                          <>
                            {' '}
                            <br />
                          </>
                        )}
                      </span>
                    ),
                  )}
                </p>
                <ViewMoreButton
                  href={item.href}
                  className="service-showcase__mobile-more-btn"
                  onClick={(e) => handleMoreClick(e, item.href)}
                />
              </div>
            </div>

            <div className="service-showcase__mobile-visual">
              <div className="service-showcase__mobile-media">
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  className="service-showcase__img"
                />
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
