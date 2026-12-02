import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './ScheduleDatePicker.css';

interface ScheduleDatePickerProps {
  checkInDate: string;
  checkOutDate: string;
  onChangeRange: (nextCheckIn: string, nextCheckOut: string) => void;
  onClose: () => void;
}

const WEEKDAYS_KO = ['일', '월', '화', '수', '목', '금', '토'] as const;

interface YearMonth {
  year: number;
  month: number; // 0-indexed (0..11)
}

function parseIsoParts(iso: string): { year: number; month: number; day: number } | null {
  const parts = iso.split('-');
  if (parts.length !== 3) return null;
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day) ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31
  ) {
    return null;
  }
  return { year, month: month - 1, day };
}

function toIsoDate(year: number, monthZeroBased: number, day: number): string {
  const d = new Date(Date.UTC(year, monthZeroBased, day));
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${dd}`;
}

export function addDaysToIso(iso: string, days: number): string {
  const parsed = parseIsoParts(iso);
  if (!parsed) return iso;
  return toIsoDate(parsed.year, parsed.month, parsed.day + days);
}

function addMonths(ym: YearMonth, delta: number): YearMonth {
  const total = ym.year * 12 + ym.month + delta;
  const year = Math.floor(total / 12);
  const month = ((total % 12) + 12) % 12;
  return { year, month };
}

function buildMonthCells(ym: YearMonth): Array<{ iso: string; day: number } | null> {
  const firstWeekday = new Date(Date.UTC(ym.year, ym.month, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(ym.year, ym.month + 1, 0)).getUTCDate();
  const cells: Array<{ iso: string; day: number } | null> = [];

  for (let i = 0; i < firstWeekday; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({
      iso: toIsoDate(ym.year, ym.month, day),
      day,
    });
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }
  return cells;
}

export function ScheduleDatePicker({
  checkInDate,
  checkOutDate,
  onChangeRange,
  onClose,
}: ScheduleDatePickerProps) {
  const initialMonth = useMemo<YearMonth>(() => {
    const parsed = parseIsoParts(checkInDate);
    if (parsed) return { year: parsed.year, month: parsed.month };
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  }, [checkInDate]);

  const [viewMonth, setViewMonth] = useState<YearMonth>(initialMonth);
  const [hoverDate, setHoverDate] = useState<string | null>(null);

  const isSelectingCheckOut = Boolean(checkInDate && !checkOutDate);
  const secondMonth = useMemo(() => addMonths(viewMonth, 1), [viewMonth]);

  const previewEndDate =
    isSelectingCheckOut && hoverDate && hoverDate > checkInDate
      ? hoverDate
      : '';
  const effectiveEndDate = checkOutDate || previewEndDate;

  const handleDayClick = (iso: string) => {
    if (!checkInDate || checkOutDate || iso <= checkInDate) {
      onChangeRange(iso, '');
      setHoverDate(null);
      return;
    }
    onChangeRange(checkInDate, iso);
    setHoverDate(null);
  };

  const handleComplete = () => {
    if (checkInDate && !checkOutDate) {
      onChangeRange(checkInDate, addDaysToIso(checkInDate, 1));
    }
    onClose();
  };

  const renderMonth = (ym: YearMonth, isSecondary = false) => {
    const cells = buildMonthCells(ym);
    const monthLabel = String(ym.month + 1).padStart(2, '0');

    return (
      <div
        className={`temenos-datepicker__month ${
          isSecondary ? 'temenos-datepicker__month--secondary' : ''
        }`}
      >
        <div className="temenos-datepicker__month-title">
          <span className="temenos-datepicker__month-num">
            {ym.year}. {monthLabel}
          </span>
        </div>

        <div className="temenos-datepicker__weekdays" aria-hidden="true">
          {WEEKDAYS_KO.map((day) => (
            <span key={day} className="temenos-datepicker__weekday">
              {day}
            </span>
          ))}
        </div>

        <div className="temenos-datepicker__grid" role="grid">
          {cells.map((cell, index) => {
            if (!cell) {
              return (
                <span
                  key={`empty-${ym.year}-${ym.month}-${index}`}
                  className="temenos-datepicker__cell temenos-datepicker__cell--empty"
                  aria-hidden="true"
                />
              );
            }

            const isStart = cell.iso === checkInDate;
            const isEnd = cell.iso === checkOutDate;
            const isPreviewEnd = !isEnd && cell.iso === previewEndDate;
            const hasRange = Boolean(
              checkInDate && effectiveEndDate && effectiveEndDate > checkInDate,
            );
            const isInRange =
              hasRange && cell.iso > checkInDate && cell.iso < effectiveEndDate;
            const isPreviewOnly = isInRange && !checkOutDate;

            const cellClasses = [
              'temenos-datepicker__cell',
              hasRange && isStart ? 'temenos-datepicker__cell--range-start' : '',
              hasRange && (isEnd || isPreviewEnd)
                ? 'temenos-datepicker__cell--range-end'
                : '',
              isInRange ? 'temenos-datepicker__cell--in-range' : '',
              isPreviewOnly ? 'temenos-datepicker__cell--preview' : '',
            ]
              .filter(Boolean)
              .join(' ');

            const btnClasses = [
              'temenos-datepicker__day',
              isStart || isEnd ? 'temenos-datepicker__day--selected' : '',
              isPreviewEnd ? 'temenos-datepicker__day--preview-end' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <div
                key={cell.iso}
                className={cellClasses}
                onMouseEnter={() => {
                  if (isSelectingCheckOut) setHoverDate(cell.iso);
                }}
              >
                <button
                  type="button"
                  className={btnClasses}
                  aria-label={`${ym.year}년 ${ym.month + 1}월 ${cell.day}일`}
                  aria-pressed={isStart || isEnd}
                  onClick={() => handleDayClick(cell.iso)}
                >
                  {cell.day}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div
      className="main-reserve__popover temenos-datepicker"
      role="dialog"
      aria-label="일정 선택 달력"
    >
      <div
        className="temenos-datepicker__calendars"
        onMouseLeave={() => setHoverDate(null)}
      >
        <div className="temenos-datepicker__nav">
          <button
            type="button"
            className="temenos-datepicker__nav-btn"
            aria-label="이전 달"
            onClick={() => setViewMonth((prev) => addMonths(prev, -1))}
          >
            <ChevronLeft size={16} strokeWidth={1.6} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="temenos-datepicker__nav-btn"
            aria-label="다음 달"
            onClick={() => setViewMonth((prev) => addMonths(prev, 1))}
          >
            <ChevronRight size={16} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div className="temenos-datepicker__months">
          {renderMonth(viewMonth, false)}
          {renderMonth(secondMonth, true)}
        </div>
      </div>

      <div className="temenos-datepicker__footer">
        <span className="temenos-datepicker__hint">
          {isSelectingCheckOut
            ? '체크아웃 날짜를 선택해 주세요'
            : '체크인과 체크아웃 날짜를 선택해 주세요'}
        </span>
        <button
          type="button"
          className="main-reserve__popover-done temenos-datepicker__done"
          onClick={handleComplete}
        >
          선택 완료
        </button>
      </div>
    </div>
  );
}
