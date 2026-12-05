import { useSyncExternalStore } from 'react';
import { addDaysToIso } from '../../components/ScheduleDatePicker';

export interface LodgeReservationState {
  checkInDate: string;
  checkOutDate: string;
  adults: number;
  children: number;
}

const STORAGE_KEY = 'temenos-lodge-reservation';
const WEEKDAYS_KO = ['일', '월', '화', '수', '목', '금', '토'] as const;

const DEFAULT_RESERVATION: LodgeReservationState = {
  checkInDate: '2026-11-13',
  checkOutDate: '2026-11-15',
  adults: 2,
  children: 1,
};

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

  const displayCheckOut =
    reservation.checkOutDate || addDaysToIso(reservation.checkInDate, 1);

  return {
    ...reservation,
    displayCheckOut,
    setDates,
    setAdults,
    setChildren,
  };
}
