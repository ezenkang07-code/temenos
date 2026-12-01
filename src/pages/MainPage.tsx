import { useEffect, useRef, useState } from 'react';
import './MainPage.css';

type ReserveTab = 'lodge' | 'cellar';

function formatKoreanMonthDay(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  if (Number.isNaN(month) || Number.isNaN(day)) return isoDate;
  return `${month}월 ${day}일`;
}

export function MainPage() {
  const [activeTab, setActiveTab] = useState<ReserveTab>('lodge');
  const [checkInDate, setCheckInDate] = useState<string>('2026-11-13');
  const [checkOutDate, setCheckOutDate] = useState<string>('2026-11-15');
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(1);
  const [openPopover, setOpenPopover] = useState<'schedule' | 'guests' | null>(
    null,
  );

  const scheduleRef = useRef<HTMLDivElement | null>(null);
  const guestsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!openPopover) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        scheduleRef.current?.contains(target) ||
        guestsRef.current?.contains(target)
      ) {
        return;
      }
      setOpenPopover(null);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPopover(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openPopover]);

  const handleCheckInChange = (nextDate: string) => {
    setCheckInDate(nextDate);
    if (nextDate && checkOutDate && nextDate >= checkOutDate) {
      const dateObj = new Date(nextDate);
      if (!Number.isNaN(dateObj.getTime())) {
        dateObj.setDate(dateObj.getDate() + 1);
        setCheckOutDate(dateObj.toISOString().slice(0, 10));
      }
    }
  };

  return (
    <main>
      <section id="kv" className="main-kv" aria-label="메인 키비주얼">
        <img
          src="/images/main-kv-img.jpg"
          alt="TEMENOS 메인 키비주얼"
          className="main-kv__img"
        />

        <div className="main-kv__overlay">
          <div className="main-kv__center">
            <p className="main-kv__eyebrow aboreto-regular">
              <span>LODGE</span>
              <span aria-hidden="true">|</span>
              <span>SHALA</span>
              <span aria-hidden="true">|</span>
              <span>CELLAR</span>
            </p>

            <h1 className="main-kv__title aboreto-regular">
              TEMENOS
              <br />
              HOUSE
            </h1>
          </div>
        </div>
      </section>

      <section className="main-reserve" aria-label="예약 탭">
        <div className="main-reserve__box">
          <div className="main-reserve__tabs" role="tablist" aria-label="예약 구분">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'lodge'}
              className={`main-reserve__tab ${
                activeTab === 'lodge' ? 'main-reserve__tab--active' : ''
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
              className={`main-reserve__tab ${
                activeTab === 'cellar' ? 'main-reserve__tab--active' : ''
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

          {activeTab === 'lodge' && (
            <div className="main-reserve__panel" role="tabpanel">
              <div className="main-reserve__field" ref={scheduleRef}>
                <span className="main-reserve__field-label">일정</span>

                <button
                  type="button"
                  className="main-reserve__date-trigger"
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
                      <span>{formatKoreanMonthDay(checkInDate)}</span>
                      <span aria-hidden="true">-</span>
                      <span>{formatKoreanMonthDay(checkOutDate)}</span>
                    </span>
                  </span>
                  <img
                    src="/icons/drop-down-icon.svg"
                    alt=""
                    aria-hidden="true"
                    className={`main-reserve__dropdown-icon ${
                      openPopover === 'schedule'
                        ? 'main-reserve__dropdown-icon--open'
                        : ''
                    }`}
                  />
                </button>

                {openPopover === 'schedule' && (
                  <div className="main-reserve__popover">
                    <label className="main-reserve__popover-row">
                      <span className="main-reserve__popover-label">체크인</span>
                      <input
                        type="date"
                        className="main-reserve__popover-input"
                        value={checkInDate}
                        onChange={(e) => handleCheckInChange(e.target.value)}
                      />
                    </label>
                    <label className="main-reserve__popover-row">
                      <span className="main-reserve__popover-label">체크아웃</span>
                      <input
                        type="date"
                        className="main-reserve__popover-input"
                        value={checkOutDate}
                        min={checkInDate}
                        onChange={(e) => setCheckOutDate(e.target.value)}
                      />
                    </label>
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
                  className="main-reserve__guest-trigger"
                  aria-expanded={openPopover === 'guests'}
                  onClick={() =>
                    setOpenPopover((prev) =>
                      prev === 'guests' ? null : 'guests',
                    )
                  }
                >
                  <img
                    src="/icons/person-icon.svg"
                    alt=""
                    aria-hidden="true"
                    className="main-reserve__person-icon"
                  />
                  <span className="main-reserve__guests">
                    <span>성인{adults}</span>
                    <span>아동{children}</span>
                  </span>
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

              <img
                src="/icons/tab-line-icon.svg"
                alt=""
                aria-hidden="true"
                className="main-reserve__divider main-reserve__divider--after-guests"
              />
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
