import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './ScheduleDatePicker.css';

interface ScheduleDatePickerProps {
  mode?: 'range' | 'single';
  checkInDate: string;
  checkOutDate: string;
  selectedTime?: string;
  timeOptions?: readonly string[];
  onChangeRange?: (nextCheckIn: string, nextCheckOut: string) => void;
  onChangeSingle?: (nextDate: string, nextTime: string) => void;
  onClose: () => void;
}

const WEEKDAYS_KO = ['일', '월', '화', '수', '목', '금', '토'] as const;
const DEFAULT_TIME_OPTIONS = [
  '12:00',
  '13:30',
  '15:00',
  '16:30',
  '18:00',
  '19:30',
  '21:00',
  '22:00',
] as const;

interface YearMonth {
  year: number;
  month: number; // 0-indexed (0..11)
}

function parseIsoParts(
  iso: string,
): { year: number; month: number; day: number } | null {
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

function buildMonthCells(
  ym: YearMonth,
): Array<{ iso: string; day: number } | null> {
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
  mode = 'range',
  checkInDate,
  checkOutDate,
  selectedTime = '18:00',
  timeOptions = DEFAULT_TIME_OPTIONS,
  onChangeRange,
  onChangeSingle,
  onClose,
}: ScheduleDatePickerProps) {
  const isSingle = mode === 'single';

  const initialMonth = useMemo<YearMonth>(() => {
    const parsed = parseIsoParts(checkInDate);
    if (parsed) return { year: parsed.year, month: parsed.month };
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  }, [checkInDate]);

  const [viewMonth, setViewMonth] = useState<YearMonth>(initialMonth);
  const [hoverDate, setHoverDate] = useState<string | null>(null);

  const isSelectingCheckOut =
    !isSingle && Boolean(checkInDate && !checkOutDate);
  const secondMonth = useMemo(() => addMonths(viewMonth, 1), [viewMonth]);

  const previewEndDate =
    isSelectingCheckOut && hoverDate && hoverDate > checkInDate
      ? hoverDate
      : '';
  const effectiveEndDate = isSingle ? '' : checkOutDate || previewEndDate;

  const handleDayClick = (iso: string) => {
    if (isSingle) {
      onChangeSingle?.(iso, selectedTime);
      return;
    }

    if (!checkInDate || checkOutDate || iso <= checkInDate) {
      onChangeRange?.(iso, '');
      setHoverDate(null);
      return;
    }
    onChangeRange?.(checkInDate, iso);
    setHoverDate(null);
  };

  const handleComplete = () => {
    if (!isSingle && checkInDate && !checkOutDate) {
      onChangeRange?.(checkInDate, addDaysToIso(checkInDate, 1));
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
            const isEnd = !isSingle && cell.iso === checkOutDate;
            const isPreviewEnd =
              !isSingle && !isEnd && cell.iso === previewEndDate;
            const hasRange =
              !isSingle &&
              Boolean(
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
      className={`main-reserve__popover temenos-datepicker ${
        isSingle ? 'temenos-datepicker--single' : ''
      }`}
      role="dialog"
      aria-label={isSingle ? '방문 날짜 및 시간 선택' : '일정 선택 달력'}
    >
      <div
        className={`temenos-datepicker__body ${
          isSingle ? 'temenos-datepicker__body--with-time' : ''
        }`}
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

          <div
            className={`temenos-datepicker__months ${
              isSingle ? 'temenos-datepicker__months--single' : ''
            }`}
          >
            {renderMonth(viewMonth, false)}
            {!isSingle && renderMonth(secondMonth, true)}
          </div>
        </div>

        {isSingle && (
          <div className="temenos-datepicker__time-panel">
            <span className="temenos-datepicker__time-label">방문 시간</span>
            <div
              className="temenos-datepicker__time-grid"
              role="listbox"
              aria-label="방문 시간 선택"
            >
              {timeOptions.map((time) => {
                const isSelected = selectedTime === time;
                return (
                  <button
                    key={time}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`temenos-datepicker__time-slot ${
                      isSelected ? 'temenos-datepicker__time-slot--active' : ''
                    }`}
                    onClick={() => onChangeSingle?.(checkInDate, time)}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="temenos-datepicker__footer">
        <span className="temenos-datepicker__hint">
          {isSingle
            ? '방문 날짜와 시간을 선택해 주세요'
            : isSelectingCheckOut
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
