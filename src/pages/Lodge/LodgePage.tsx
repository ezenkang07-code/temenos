import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ScheduleDatePicker,
  addDaysToIso,
} from '../../components/ScheduleDatePicker';
import { AboutKvSection } from '../About/AboutKvSection';
import type { SubMenuPageProps } from '../About';
import {
  formatKoreanDateWithDay,
  getNightCount,
  useLodgeReservation,
} from './lodgeReservationStore';
import './LodgePage.css';

interface LodgeRoomVariant {
  id: string;
  roomType: string;
  maxGuests: number;
  specs: readonly string[];
  price: string;
  priceUnit: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

interface LodgeFilterCriteria {
  checkInDate: string;
  checkOutDate: string;
  adults: number;
  children: number;
}

interface LodgeVillaGroup {
  id: string;
  sectionTitle: string;
  spaciousHeaderGap?: boolean;
  rooms: readonly LodgeRoomVariant[];
}

const LODGE_VILLA_GROUPS: readonly LodgeVillaGroup[] = [
  {
    id: 'forest-villa',
    sectionTitle: 'Forest Villa',
    rooms: [
      {
        id: 'forest-villa-suite-terrace',
        roomType: 'Suite, Terrace',
        maxGuests: 3,
        specs: ['기본형 / 최대 3명', '|', '킹 침대 1'],
        price: 'KRW 550,000 ~',
        priceUnit: '1박 기준',
        href: '/lodge/forest-villa',
        imageSrc: '/images/lodge-forest-01.jpg',
        imageAlt: 'TEMENOS Forest Villa - Suite, Terrace',
      },
      {
        id: 'forest-villa-2-bedrooms',
        roomType: 'Villa, 2 Bedrooms (Garden Pool)',
        maxGuests: 5,
        specs: ['기본형 / 최대 5명', '|', '킹 침대 2'],
        price: 'KRW 680,000 ~',
        priceUnit: '1박 기준',
        href: '/lodge/forest-villa',
        imageSrc: '/images/lodge-forest-02.jpg',
        imageAlt: 'TEMENOS Forest Villa - 2 Bedrooms (Garden Pool)',
      },
      {
        id: 'forest-villa-3-bedrooms',
        roomType: 'Villa, 3 Bedrooms (Pool Villa)',
        maxGuests: 8,
        specs: ['기본형 / 최대 8명', '|', '킹 침대 3 / 슈퍼싱글 침대 1'],
        price: 'KRW 890,000 ~',
        priceUnit: '1박 기준',
        href: '/lodge/forest-villa',
        imageSrc: '/images/lodge-forest-03.jpg',
        imageAlt: 'TEMENOS Forest Villa - 3 Bedrooms (Pool Villa)',
      },
    ],
  },
  {
    id: 'stone-villa',
    sectionTitle: 'Stone Villa',
    spaciousHeaderGap: true,
    rooms: [
      {
        id: 'stone-villa-suite-estate',
        roomType: 'Suite (estate)',
        maxGuests: 3,
        specs: ['기본형 / 최대 3명', '|', '킹 침대 1'],
        price: 'KRW 550,000 ~',
        priceUnit: '1박 기준',
        href: '/lodge/stone-villa',
        imageSrc: '/images/lodge-stone-01.jpg',
        imageAlt: 'TEMENOS Stone Villa - Suite (estate)',
      },
      {
        id: 'stone-villa-2-bedrooms',
        roomType: 'Villa, 2 Bedrooms (pool villa)',
        maxGuests: 5,
        specs: ['기본형 / 최대 5명', '|', '킹 침대 2'],
        price: 'KRW 680,000 ~',
        priceUnit: '1박 기준',
        href: '/lodge/stone-villa',
        imageSrc: '/images/lodge-stone-02.jpg',
        imageAlt: 'TEMENOS Stone Villa - 2 Bedrooms (pool villa)',
      },
      {
        id: 'stone-villa-3-bedrooms',
        roomType: 'Villa, 3 Bedrooms (Pool Villa)',
        maxGuests: 8,
        specs: ['기본형 / 최대 8명', '|', '킹 침대 3 / 슈퍼싱글 침대 1'],
        price: 'KRW 890,000 ~',
        priceUnit: '1박 기준',
        href: '/lodge/stone-villa',
        imageSrc: '/images/lodge-stone-03.jpg',
        imageAlt: 'TEMENOS Stone Villa - 3 Bedrooms (Pool Villa)',
      },
    ],
  },
  {
    id: 'valley-suite',
    sectionTitle: 'Valley Suite',
    spaciousHeaderGap: true,
    rooms: [
      {
        id: 'valley-suite-temenos',
        roomType: 'Suite (temenos Suite)',
        maxGuests: 3,
        specs: ['기본형 / 최대 3명', '|', '킹 침대 1'],
        price: 'KRW 550,000 ~',
        priceUnit: '1박 기준',
        href: '/lodge/valley-suite',
        imageSrc: '/images/lodge-valley-01.jpg',
        imageAlt: 'TEMENOS Valley Suite - Suite (temenos Suite)',
      },
      {
        id: 'valley-suite-estate',
        roomType: 'suite (estate)',
        maxGuests: 5,
        specs: ['기본형 / 최대 5명', '|', '킹 침대 2'],
        price: 'KRW 680,000 ~',
        priceUnit: '1박 기준',
        href: '/lodge/valley-suite',
        imageSrc: '/images/lodge-valley-02.jpg',
        imageAlt: 'TEMENOS Valley Suite - suite (estate)',
      },
      {
        id: 'valley-suite-3-bedrooms',
        roomType: 'Villa, 3 Bedrooms (Pool Villa)',
        maxGuests: 8,
        specs: ['기본형 / 최대 8명', '|', '킹 침대 3 / 슈퍼싱글 침대 1'],
        price: 'KRW 890,000 ~',
        priceUnit: '1박 기준',
        href: '/lodge/valley-suite',
        imageSrc: '/images/lodge-valley-03.jpg',
        imageAlt: 'TEMENOS Valley Suite - 3 Bedrooms (Pool Villa)',
      },
    ],
  },
];

export function LodgePage({ onNavigate }: SubMenuPageProps) {
  const {
    checkInDate,
    checkOutDate,
    displayCheckOut,
    adults,
    children,
    setDates,
    setAdults,
    setChildren,
    setSelectedRoomId,
  } = useLodgeReservation();
  const [openPopover, setOpenPopover] = useState<'schedule' | 'guests' | null>(
    null,
  );
  const [appliedFilter, setAppliedFilter] =
    useState<LodgeFilterCriteria | null>(null);

  const scheduleRef = useRef<HTMLDivElement | null>(null);
  const guestsRef = useRef<HTMLDivElement | null>(null);
  const roomsSectionRef = useRef<HTMLElement | null>(null);

  const filteredGroups = useMemo(() => {
    if (!appliedFilter) return LODGE_VILLA_GROUPS;
    const totalGuests = appliedFilter.adults + appliedFilter.children;
    const nights = getNightCount(
      appliedFilter.checkInDate,
      appliedFilter.checkOutDate,
    );
    if (nights < 1) return [];

    return LODGE_VILLA_GROUPS.map((group) => ({
      ...group,
      rooms: group.rooms.filter((room) => totalGuests <= room.maxGuests),
    })).filter((group) => group.rooms.length > 0);
  }, [appliedFilter]);

  const filteredRoomCount = useMemo(
    () => filteredGroups.reduce((sum, group) => sum + group.rooms.length, 0),
    [filteredGroups],
  );

  const handleSearchRooms = () => {
    const effectiveCheckOut = checkOutDate || addDaysToIso(checkInDate, 1);
    if (!checkOutDate && checkInDate) {
      setDates(checkInDate, effectiveCheckOut);
    }
    setOpenPopover(null);
    setAppliedFilter({
      checkInDate,
      checkOutDate: effectiveCheckOut,
      adults,
      children,
    });
    roomsSectionRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  useEffect(() => {
    if (!openPopover) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        openPopover === 'schedule' &&
        scheduleRef.current &&
        !scheduleRef.current.contains(target)
      ) {
        setOpenPopover(null);
      }
      if (
        openPopover === 'guests' &&
        guestsRef.current &&
        !guestsRef.current.contains(target)
      ) {
        setOpenPopover(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPopover(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openPopover]);

  return (
    <main className="lodge-page">
      <AboutKvSection
        title="LODGE"
        imageSrc="/images/lodge-kv.jpg"
        imageAlt="TEMENOS LODGE 키비주얼"
        scrollShrink={false}
      />

      <section className="lodge-reserve" aria-label="객실 예약 검색">
        <div className="lodge-reserve__box">
          <div className="lodge-reserve__options">
            <div className="lodge-reserve__field" ref={scheduleRef}>
              <span className="lodge-reserve__label">일정</span>

              <button
                type="button"
                className="lodge-reserve__trigger"
                aria-expanded={openPopover === 'schedule'}
                onClick={() =>
                  setOpenPopover((prev) =>
                    prev === 'schedule' ? null : 'schedule',
                  )
                }
              >
                <span className="lodge-reserve__value-group">
                  <span
                    className="lodge-reserve__icon lodge-reserve__icon--schedule"
                    aria-hidden="true"
                  />
                  <span className="lodge-reserve__value-list">
                    <span>{formatKoreanDateWithDay(checkInDate)}</span>
                    <span aria-hidden="true">-</span>
                    <span>{formatKoreanDateWithDay(displayCheckOut)}</span>
                  </span>
                </span>
                <span
                  className={`lodge-reserve__icon lodge-reserve__icon--dropdown ${openPopover === 'schedule'
                      ? 'lodge-reserve__icon--dropdown-open'
                      : ''
                    }`}
                  aria-hidden="true"
                />
              </button>

              {openPopover === 'schedule' && (
                <ScheduleDatePicker
                  mode="range"
                  checkInDate={checkInDate}
                  checkOutDate={checkOutDate}
                  onChangeRange={(nextCheckIn, nextCheckOut) => {
                    setDates(nextCheckIn, nextCheckOut);
                  }}
                  onClose={() => setOpenPopover(null)}
                />
              )}
            </div>

            <span
              className="lodge-reserve__divider"
              aria-hidden="true"
            />

            <div className="lodge-reserve__field" ref={guestsRef}>
              <span className="lodge-reserve__label">인원</span>

              <button
                type="button"
                className="lodge-reserve__trigger"
                aria-expanded={openPopover === 'guests'}
                onClick={() =>
                  setOpenPopover((prev) =>
                    prev === 'guests' ? null : 'guests',
                  )
                }
              >
                <span className="lodge-reserve__value-group">
                  <span
                    className="lodge-reserve__icon lodge-reserve__icon--person"
                    aria-hidden="true"
                  />
                  <span className="lodge-reserve__value-list">
                    <span>성인 {adults}</span>
                    <span aria-hidden="true">/</span>
                    <span>아동 {children}</span>
                  </span>
                </span>
                <span
                  className={`lodge-reserve__icon lodge-reserve__icon--dropdown ${openPopover === 'guests'
                      ? 'lodge-reserve__icon--dropdown-open'
                      : ''
                    }`}
                  aria-hidden="true"
                />
              </button>

              {openPopover === 'guests' && (
                <div className="lodge-reserve__popover">
                  <div className="lodge-reserve__stepper-row">
                    <span className="lodge-reserve__stepper-title">성인</span>
                    <div className="lodge-reserve__stepper-controls">
                      <button
                        type="button"
                        className="lodge-reserve__stepper-btn"
                        disabled={adults <= 1}
                        aria-label="성인 인원 감소"
                        onClick={() => setAdults((v) => Math.max(1, v - 1))}
                      >
                        -
                      </button>
                      <span className="lodge-reserve__stepper-count">
                        {adults}
                      </span>
                      <button
                        type="button"
                        className="lodge-reserve__stepper-btn"
                        disabled={adults >= 6}
                        aria-label="성인 인원 증가"
                        onClick={() => setAdults((v) => Math.min(6, v + 1))}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="lodge-reserve__stepper-row">
                    <span className="lodge-reserve__stepper-title">아동</span>
                    <div className="lodge-reserve__stepper-controls">
                      <button
                        type="button"
                        className="lodge-reserve__stepper-btn"
                        disabled={children <= 0}
                        aria-label="아동 인원 감소"
                        onClick={() => setChildren((v) => Math.max(0, v - 1))}
                      >
                        -
                      </button>
                      <span className="lodge-reserve__stepper-count">
                        {children}
                      </span>
                      <button
                        type="button"
                        className="lodge-reserve__stepper-btn"
                        disabled={children >= 4}
                        aria-label="아동 인원 증가"
                        onClick={() => setChildren((v) => Math.min(4, v + 1))}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="lodge-reserve__popover-done"
                    onClick={() => setOpenPopover(null)}
                  >
                    완료
                  </button>
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            className="lodge-reserve__submit-btn"
            onClick={handleSearchRooms}
          >
            객실 보기
          </button>
        </div>
      </section>

      <section
        ref={roomsSectionRef}
        className="lodge-rooms"
        aria-label="객실 안내"
      >
        {appliedFilter && (
          <div className="lodge-rooms__filter-bar">
            <p className="lodge-rooms__filter-summary">
              <span>
                {formatKoreanDateWithDay(appliedFilter.checkInDate)} -{' '}
                {formatKoreanDateWithDay(appliedFilter.checkOutDate)} (
                {getNightCount(
                  appliedFilter.checkInDate,
                  appliedFilter.checkOutDate,
                )}
                박)
              </span>
              <span aria-hidden="true">·</span>
              <span>
                성인 {appliedFilter.adults} / 아동 {appliedFilter.children} (총{' '}
                {appliedFilter.adults + appliedFilter.children}명)
              </span>
              <span aria-hidden="true">·</span>
              <span>예약 가능 객실 {filteredRoomCount}개</span>
            </p>
            <button
              type="button"
              className="lodge-rooms__reset-btn"
              onClick={() => setAppliedFilter(null)}
            >
              전체 객실 보기
            </button>
          </div>
        )}

        {filteredGroups.length > 0 ? (
          filteredGroups.map((group, groupIdx) => (
            <article
              key={group.id}
              className={`lodge-room ${groupIdx > 0 && group.spaciousHeaderGap
                  ? 'lodge-room--spacious-head'
                  : ''
                }`}
              aria-label={group.sectionTitle}
            >
              <div className="lodge-room__divider" aria-hidden="true" />
              <h2 className="lodge-room__title">{group.sectionTitle}</h2>

              {group.rooms.map((room) => (
                <div key={room.id} className="lodge-room__row">
                  <div className="lodge-room__media">
                    <img
                      src={room.imageSrc}
                      alt={room.imageAlt}
                      className="lodge-room__img"
                    />
                  </div>

                  <div className="lodge-room__info">
                    <h3 className="lodge-room__type">{room.roomType}</h3>

                    <div className="lodge-room__meta">
                      {room.specs.map((spec, idx) => (
                        <span
                          key={`${room.id}-spec-${idx}`}
                          aria-hidden={spec === '|' ? true : undefined}
                        >
                          {spec}
                        </span>
                      ))}
                    </div>

                    <p className="lodge-room__price">{room.price}</p>
                    <p className="lodge-room__price-unit">{room.priceUnit}</p>

                    <button
                      type="button"
                      className="lodge-room__view-more"
                      onClick={() => {
                        setSelectedRoomId(room.id);
                        onNavigate?.(room.href);
                      }}
                    >
                      <span>View more</span>
                      <span className="lodge-room__arrow" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </article>
          ))
        ) : (
          <div className="lodge-rooms__empty">
            <p className="lodge-rooms__empty-text">
              선택하신 일정과 인원 조건(총{' '}
              {appliedFilter
                ? appliedFilter.adults + appliedFilter.children
                : adults + children}
              명)에 맞는 객실이 없습니다. (객실별 최대 수용 인원: 8명)
            </p>
            <button
              type="button"
              className="lodge-rooms__reset-btn"
              onClick={() => setAppliedFilter(null)}
            >
              전체 객실 보기
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
