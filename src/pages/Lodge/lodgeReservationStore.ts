import { useSyncExternalStore } from 'react';
import { addDaysToIso } from '../../components/ScheduleDatePicker';

export interface LodgeRoomSummary {
  id: string;
  villaName: string;
  name: string;
  meta: string;
  details: readonly string[];
  benefit: string;
  nightlyPrice: number;
  imageSrc: string;
  imageAlt: string;
  href: string;
}

export const LODGE_RESERVATION_ROOMS: readonly LodgeRoomSummary[] = [
  {
    id: 'forest-villa-suite-terrace',
    villaName: 'forest villa',
    name: 'Suite, Terrace',
    meta: '기본형 / 최대 3명',
    details: ['침실 1', '|', '침구 1', '|', '욕실 1'],
    benefit: '조식포함',
    nightlyPrice: 550000,
    imageSrc: '/images/lodge-forest-01.jpg',
    imageAlt: 'TEMENOS Forest Villa - Suite, Terrace',
    href: '/lodge/forest-villa',
  },
  {
    id: 'forest-villa-2-bedrooms',
    villaName: 'forest villa',
    name: 'Villa, 2 Bedrooms (Garden Pool)',
    meta: '기본형 / 최대 5명',
    details: ['침실 2', '|', '침구 2', '|', '욕실 2'],
    benefit: '조식포함',
    nightlyPrice: 680000,
    imageSrc: '/images/lodge-forest-02.jpg',
    imageAlt: 'TEMENOS Forest Villa - 2 Bedrooms (Garden Pool)',
    href: '/lodge/forest-villa',
  },
  {
    id: 'forest-villa-3-bedrooms',
    villaName: 'forest villa',
    name: 'Villa, 3 Bedrooms (Pool Villa)',
    meta: '기본형 / 최대 8명',
    details: ['침실 3', '|', '침구 4', '|', '욕실 3'],
    benefit: '조식포함',
    nightlyPrice: 890000,
    imageSrc: '/images/lodge-forest-03.jpg',
    imageAlt: 'TEMENOS Forest Villa - 3 Bedrooms (Pool Villa)',
    href: '/lodge/forest-villa',
  },
  {
    id: 'stone-villa-suite-estate',
    villaName: 'stone villa',
    name: 'Suite (estate)',
    meta: '기본형 / 최대 3명',
    details: ['침실 1', '|', '침구 1', '|', '욕실 1'],
    benefit: '조식포함',
    nightlyPrice: 550000,
    imageSrc: '/images/lodge-stone-01.jpg',
    imageAlt: 'TEMENOS Stone Villa - Suite (estate)',
    href: '/lodge/stone-villa',
  },
  {
    id: 'stone-villa-2-bedrooms',
    villaName: 'stone villa',
    name: 'Villa, 2 Bedrooms (pool villa)',
    meta: '기본형 / 최대 5명',
    details: ['침실 2', '|', '침구 2', '|', '욕실 2'],
    benefit: '조식포함',
    nightlyPrice: 680000,
    imageSrc: '/images/lodge-stone-02.jpg',
    imageAlt: 'TEMENOS Stone Villa - 2 Bedrooms (pool villa)',
    href: '/lodge/stone-villa',
  },
  {
    id: 'stone-villa-3-bedrooms',
    villaName: 'stone villa',
    name: 'Villa, 3 Bedrooms (Pool Villa)',
    meta: '기본형 / 최대 8명',
    details: ['침실 3', '|', '침구 4', '|', '욕실 3'],
    benefit: '조식포함',
    nightlyPrice: 890000,
    imageSrc: '/images/lodge-stone-03.jpg',
    imageAlt: 'TEMENOS Stone Villa - 3 Bedrooms (Pool Villa)',
    href: '/lodge/stone-villa',
  },
  {
    id: 'valley-suite-temenos',
    villaName: 'valley suite',
    name: 'Suite (temenos Suite)',
    meta: '기본형 / 최대 3명',
    details: ['침실 1', '|', '침구 1', '|', '욕실 1'],
    benefit: '조식포함',
    nightlyPrice: 550000,
    imageSrc: '/images/lodge-valley-01.jpg',
    imageAlt: 'TEMENOS Valley Suite - Suite (temenos Suite)',
    href: '/lodge/valley-suite',
  },
  {
    id: 'valley-suite-estate',
    villaName: 'valley suite',
    name: 'suite (estate)',
    meta: '기본형 / 최대 5명',
    details: ['침실 2', '|', '침구 2', '|', '욕실 2'],
    benefit: '조식포함',
    nightlyPrice: 680000,
    imageSrc: '/images/lodge-valley-02.jpg',
    imageAlt: 'TEMENOS Valley Suite - suite (estate)',
    href: '/lodge/valley-suite',
  },
  {
    id: 'valley-suite-3-bedrooms',
    villaName: 'valley suite',
    name: 'Villa, 3 Bedrooms (Pool Villa)',
    meta: '기본형 / 최대 8명',
    details: ['침실 3', '|', '침구 4', '|', '욕실 3'],
    benefit: '조식포함',
    nightlyPrice: 890000,
    imageSrc: '/images/lodge-valley-03.jpg',
    imageAlt: 'TEMENOS Valley Suite - 3 Bedrooms (Pool Villa)',
    href: '/lodge/valley-suite',
  },
];

export function getLodgeRoomById(roomId: string): LodgeRoomSummary {
  return (
    LODGE_RESERVATION_ROOMS.find((room) => room.id === roomId) ??
    LODGE_RESERVATION_ROOMS[0]
  );
}

export interface LodgeReservationState {
  checkInDate: string;
  checkOutDate: string;
  adults: number;
  children: number;
  selectedRoomId: string;
  optionQuantities: Record<string, number>;
}

export interface ReserveOptionVariant {
  id: string;
  label?: string;
  price: number;
  maxQty?: number;
}

export interface ReserveOptionItem {
  id: string;
  title: string;
  subtitle: string;
  variants: readonly ReserveOptionVariant[];
}

export interface ReserveOptionCategory {
  id: string;
  heading: string;
  items: readonly ReserveOptionItem[];
}

export const RESERVE_OPTION_CATEGORIES: readonly ReserveOptionCategory[] = [
  {
    id: 'dining',
    heading: 'DINING',
    items: [
      {
        id: 'adult-breakfast',
        title: '성인 조식 추가',
        subtitle: '성인 1인 기준 / 뷔페 이용',
        variants: [{ id: 'adult-breakfast', price: 16000 }],
      },
      {
        id: 'child-breakfast',
        title: '어린이 조식 추가',
        subtitle: '초등생 이하',
        variants: [{ id: 'child-breakfast', price: 6000 }],
      },
      {
        id: 'room-service',
        title: '룸서비스 세트',
        subtitle: '객실에서 즐기는 프라이빗 다이닝',
        variants: [{ id: 'room-service', price: 60000, maxQty: 1 }],
      },
    ],
  },
  {
    id: 'wellness',
    heading: 'WELLNESS',
    items: [
      {
        id: 'premium-spa',
        title: '프리미엄 스파',
        subtitle: '60분 / 90분 시간 선택',
        variants: [
          { id: 'spa-60', label: '60분', price: 27000, maxQty: 6 },
          { id: 'spa-90', label: '90분', price: 37000, maxQty: 6 },
        ],
      },
      {
        id: 'yoga-program',
        title: '요가 프로그램',
        subtitle: '1시간 10분 Class',
        variants: [{ id: 'yoga-program', price: 20000, maxQty: 6 }],
      },
    ],
  },
  {
    id: 'special',
    heading: 'SPECIAL',
    items: [
      {
        id: 'anniversary-setting',
        title: '기념일 세팅',
        subtitle: '케이크 및 객실 데코레이션',
        variants: [{ id: 'anniversary-setting', price: 60000, maxQty: 1 }],
      },
    ],
  },
  {
    id: 'service',
    heading: 'SERVICE',
    items: [
      {
        id: 'valet-parking',
        title: '발렛 파킹',
        subtitle: '1박 기준',
        variants: [{ id: 'valet-parking', price: 30000, maxQty: 1 }],
      },
      {
        id: 'late-checkout',
        title: '레이트 체크아웃',
        subtitle: '최대 14:00까지 연장 가능',
        variants: [{ id: 'late-checkout', price: 30000, maxQty: 1 }],
      },
    ],
  },
];

export function formatOptionPrice(amount: number): string {
  return `+ ${amount.toLocaleString('ko-KR')} KRW`;
}

const STORAGE_KEY = 'temenos-lodge-reservation';
const WEEKDAYS_KO = ['일', '월', '화', '수', '목', '금', '토'] as const;

const DEFAULT_RESERVATION: LodgeReservationState = {
  checkInDate: '2026-11-13',
  checkOutDate: '2026-11-15',
  adults: 2,
  children: 1,
  selectedRoomId: 'forest-villa-suite-terrace',
  optionQuantities: {},
};

function sanitizeOptionQuantities(raw: unknown): Record<string, number> {
  if (!raw || typeof raw !== 'object') return {};
  const result: Record<string, number> = {};
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof value === 'number' && Number.isInteger(value) && value > 0) {
      result[key] = value;
    }
  }
  return result;
}

function readInitialReservation(): LodgeReservationState {
  if (typeof window === 'undefined') return DEFAULT_RESERVATION;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_RESERVATION;
    const parsed = JSON.parse(raw) as Partial<LodgeReservationState>;
    return {
      checkInDate:
        typeof parsed.checkInDate === 'string' && parsed.checkInDate
          ? parsed.checkInDate
          : DEFAULT_RESERVATION.checkInDate,
      checkOutDate:
        typeof parsed.checkOutDate === 'string' && parsed.checkOutDate
          ? parsed.checkOutDate
          : DEFAULT_RESERVATION.checkOutDate,
      adults:
        typeof parsed.adults === 'number' && parsed.adults >= 1
          ? Math.min(6, parsed.adults)
          : DEFAULT_RESERVATION.adults,
      children:
        typeof parsed.children === 'number' && parsed.children >= 0
          ? Math.min(4, parsed.children)
          : DEFAULT_RESERVATION.children,
      selectedRoomId:
        typeof parsed.selectedRoomId === 'string' &&
        LODGE_RESERVATION_ROOMS.some((room) => room.id === parsed.selectedRoomId)
          ? parsed.selectedRoomId
          : DEFAULT_RESERVATION.selectedRoomId,
      optionQuantities: sanitizeOptionQuantities(parsed.optionQuantities),
    };
  } catch {
    return DEFAULT_RESERVATION;
  }
}

let currentState: LodgeReservationState = readInitialReservation();
const listeners = new Set<() => void>();

function updateReservation(
  updater: (prev: LodgeReservationState) => LodgeReservationState,
) {
  currentState = updater(currentState);
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(currentState));
  } catch {
    // Ignore storage write errors in restricted browsing contexts.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): LodgeReservationState {
  return currentState;
}

export function getNightCount(checkInIso: string, checkOutIso: string): number {
  const inParts = checkInIso.split('-').map(Number);
  const outParts = checkOutIso.split('-').map(Number);
  if (
    inParts.length !== 3 ||
    outParts.length !== 3 ||
    inParts.some((n) => !Number.isInteger(n)) ||
    outParts.some((n) => !Number.isInteger(n))
  ) {
    return 1;
  }
  const inUtc = Date.UTC(inParts[0], inParts[1] - 1, inParts[2]);
  const outUtc = Date.UTC(outParts[0], outParts[1] - 1, outParts[2]);
  const diffDays = Math.round((outUtc - inUtc) / 86400000);
  return Math.max(1, diffDays);
}

export function formatKoreanDateWithDay(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day)
  ) {
    return isoDate;
  }
  const utcDay = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  const weekday = WEEKDAYS_KO[utcDay] ?? '';
  return `${month}월 ${day}일(${weekday})`;
}

export function formatDotDateWithDay(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day)
  ) {
    return isoDate;
  }
  const utcDay = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  const weekday = WEEKDAYS_KO[utcDay] ?? '';
  const mm = String(month).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${mm}.${dd}(${weekday})`;
}

export function useLodgeReservation() {
  const reservation = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const setDates = (checkInDate: string, checkOutDate: string) => {
    updateReservation((prev) => ({
      ...prev,
      checkInDate,
      checkOutDate,
    }));
  };

  const setAdults = (next: number | ((prev: number) => number)) => {
    updateReservation((prev) => {
      const value = typeof next === 'function' ? next(prev.adults) : next;
      return { ...prev, adults: Math.max(1, Math.min(6, value)) };
    });
  };

  const setChildren = (next: number | ((prev: number) => number)) => {
    updateReservation((prev) => {
      const value = typeof next === 'function' ? next(prev.children) : next;
      return { ...prev, children: Math.max(0, Math.min(4, value)) };
    });
  };

  const setSelectedRoomId = (selectedRoomId: string) => {
    const validRoom = getLodgeRoomById(selectedRoomId);
    updateReservation((prev) => ({
      ...prev,
      selectedRoomId: validRoom.id,
    }));
  };

  const updateOptionQuantity = (
    variantId: string,
    delta: number,
    maxQty?: number,
  ) => {
    updateReservation((prev) => {
      const current = prev.optionQuantities[variantId] ?? 0;
      const upperBound = maxQty ?? 99;
      const next = Math.max(0, Math.min(upperBound, current + delta));
      if (next === current) return prev;
      return {
        ...prev,
        optionQuantities: {
          ...prev.optionQuantities,
          [variantId]: next,
        },
      };
    });
  };

  const resetOptions = () => {
    updateReservation((prev) => ({
      ...prev,
      optionQuantities: {},
    }));
  };

  const displayCheckOut =
    reservation.checkOutDate || addDaysToIso(reservation.checkInDate, 1);
  const selectedRoom = getLodgeRoomById(reservation.selectedRoomId);

  return {
    ...reservation,
    selectedRoom,
    displayCheckOut,
    setDates,
    setAdults,
    setChildren,
    setSelectedRoomId,
    updateOptionQuantity,
    resetOptions,
  };
}
