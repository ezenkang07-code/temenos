import { useEffect, useRef, useState } from 'react';
import { PolicyModal, type PolicyModalType } from '../../commons';
import { addDaysToIso } from '../../components/ScheduleDatePicker';
import type { SubMenuPageProps } from '../About';
import {
  RESERVE_OPTION_CATEGORIES,
  formatDotDateWithDay,
  getNightCount,
  useLodgeReservation,
} from '../Lodge/lodgeReservationStore';
import './ReservationPage.css';

function formatReserveWon(amount: number): string {
  return `₩${amount.toLocaleString('ko-KR')}`;
}

function formatDotDateFull(isoDate: string): string {
  return isoDate.replace(/-/g, '.');
}

type ReservationErrorField =
  | 'name'
  | 'email'
  | 'phone'
  | 'cardOwner'
  | 'cardNumber'
  | 'expiry'
  | 'specialRequest'
  | 'consent';

type ReservationErrors = Partial<Record<ReservationErrorField, string>>;

const RESERVE_NOTICES: readonly string[] = [
  '체크인 시 예약자 본인 확인을 위한 신분증 지참이 필요합니다.',
  '전 객실 및 단지 내 금연이며, 실내 흡연 및 개인 화기 사용 시 특수 클리닝 비용이 부과됩니다.',
  '원시림 생태계 보존과 온전한 정적 유지를 위해 반려동물 동반 입실은 사전 문의 후 가능합니다.',
  '객실별 기준 인원 초과 시 쾌적한 휴식과 안전을 위해 입실이 제한될 수 있습니다.',
  '웰니스 프로그램 및 다이닝 추가 요청은 체크인 전 사전 문의 시에만 반영 가능합니다.',
  '모든 웰니스 프로그램 및 프라이빗 다이닝 옵션은 사전 예약 및 결제 완료 후 이용 가능합니다.',
  '선택하신 독채 빌라 타입 및 투숙 일정에 따라 제공되는 시즌 프로그램과 포함 혜택이 상이할 수 있습니다.',
  '원시림 보호와 화재 예방을 위해 전 객실 및 단지 내 모든 구역에서 개인 화기 사용과 흡연을 엄격히 금합니다.',
  '객실 내 원목 가구, 도자기 다기 등 비치된 기물의 파손 및 분실 시 별도의 복구 또는 배상 비용이 청구될 수 있습니다.',
  '예약 및 추가 옵션의 취소·변경은 체크인 7일 전까지 가능하며, 이후에는 위약금 또는 수수료가 발생할 수 있습니다.',
];

export function ReservationPage({ onBackHome, onNavigate }: SubMenuPageProps) {
  const {
    checkInDate,
    displayCheckOut,
    adults,
    children,
    selectedRoom,
    optionQuantities,
    resetOptions,
  } = useLodgeReservation();
  const [isComplete, setIsComplete] = useState(false);
  const [specialRequest, setSpecialRequest] = useState('');
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cardOwner, setCardOwner] = useState('');
  const [cardNumbers, setCardNumbers] = useState<
    [string, string, string, string]
  >(['', '', '', '']);
  const [expiryMonth, setExpiryMonth] = useState('');
  const [expiryYear, setExpiryYear] = useState('');
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const [agreeCancel, setAgreeCancel] = useState(false);
  const [formErrors, setFormErrors] = useState<ReservationErrors>({});
  const [activePolicyModal, setActivePolicyModal] =
    useState<PolicyModalType | null>(null);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [reservationNotice, setReservationNotice] = useState<string | null>(
    null,
  );
  const allAgreed = agreePrivacy && agreeCancel;
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const cardInputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const expiryYearRef = useRef<HTMLInputElement | null>(null);
  const bookerSectionRef = useRef<HTMLDivElement | null>(null);
  const paymentSectionRef = useRef<HTMLDivElement | null>(null);
  const requestSectionRef = useRef<HTMLDivElement | null>(null);
  const consentSectionRef = useRef<HTMLDivElement | null>(null);
  const lastNameInputRef = useRef<HTMLInputElement | null>(null);
  const firstNameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const phoneInputRef = useRef<HTMLInputElement | null>(null);
  const cardOwnerInputRef = useRef<HTMLInputElement | null>(null);
  const expiryMonthInputRef = useRef<HTMLInputElement | null>(null);
  const nights = getNightCount(checkInDate, displayCheckOut);
  const hasAnniversarySetting =
    (optionQuantities['anniversary-setting'] ?? 0) > 0;

  const selectedOptions = RESERVE_OPTION_CATEGORIES.flatMap((category) =>
    category.items.flatMap((item) =>
      item.variants.flatMap((variant) => {
        const qty = optionQuantities[variant.id] ?? 0;
        if (qty <= 0) return [];
        const displayName = variant.label
          ? `${item.title} (${variant.label})`
          : item.title;
        return [{ id: variant.id, displayName, qty, price: variant.price }];
      }),
    ),
  );

  const roomNightDates = Array.from({ length: nights }, (_, index) =>
    addDaysToIso(checkInDate, index),
  );
  const roomFeeTotal = selectedRoom.nightlyPrice * nights;
  const optionsFeeTotal = selectedOptions.reduce(
    (sum, option) => sum + option.price * option.qty,
    0,
  );
  const discountAmount = 0;
  const totalPaymentAmount = Math.max(
    0,
    roomFeeTotal + optionsFeeTotal - discountAmount,
  );

  const clearFieldError = (field: ReservationErrorField) => {
    setFormErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setReservationNotice(null);
  };

  const handleCardNumberChange = (index: number, rawValue: string) => {
    const digits = rawValue.replace(/\D/g, '').slice(0, 4);
    clearFieldError('cardNumber');
    setCardNumbers((prev) => {
      const next: [string, string, string, string] = [...prev];
      next[index] = digits;
      return next;
    });
    if (digits.length === 4 && index < 3) {
      cardInputRefs.current[index + 1]?.focus();
    }
  };

  useEffect(() => {
    const syncHeight = () => {
      const el = textareaRef.current;
      if (!el) return;
      el.style.height = 'auto';
      el.style.height = `${Math.max(150, el.scrollHeight)}px`;
    };
    syncHeight();
    window.addEventListener('resize', syncHeight);
    return () => window.removeEventListener('resize', syncHeight);
  }, [specialRequest, isComplete]);

  useEffect(() => {
    if (!isConfirmModalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsConfirmModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isConfirmModalOpen]);

  const handleToggleAllConsents = () => {
    const nextValue = !allAgreed;
    setAgreePrivacy(nextValue);
    setAgreeCancel(nextValue);
    if (nextValue) {
      clearFieldError('consent');
    }
  };

  const handleSummaryReserveClick = () => {
    const nextErrors: ReservationErrors = {};

    if (!lastName.trim() || !firstName.trim()) {
      nextErrors.name = '성과 이름을 모두 입력해주세요.';
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      nextErrors.email = '올바른 이메일 주소를 입력해주세요.';
    }
    if (!/^\d{9,11}$/.test(phone.trim())) {
      nextErrors.phone = '-를 제외한 올바른 전화번호를 입력해주세요.';
    }

    if (cardOwner.trim().length < 2) {
      nextErrors.cardOwner = '카드 소유자 명을 입력해주세요.';
    }
    if (!cardNumbers.every((segment) => /^\d{4}$/.test(segment))) {
      nextErrors.cardNumber = '카드 번호 16자리를 정확히 입력해주세요.';
    }

    const mm = Number(expiryMonth);
    const yy = Number(expiryYear);
    const now = new Date();
    const currentYy = now.getFullYear() % 100;
    const currentMm = now.getMonth() + 1;
    const isExpiryValid =
      /^\d{2}$/.test(expiryMonth) &&
      /^\d{2}$/.test(expiryYear) &&
      mm >= 1 &&
      mm <= 12 &&
      (yy > currentYy || (yy === currentYy && mm >= currentMm));

    if (!isExpiryValid) {
      nextErrors.expiry = '유효 기간(MM / YY)을 정확히 입력해주세요.';
    }

    if (hasAnniversarySetting && !specialRequest.trim()) {
      nextErrors.specialRequest =
        '기념일 세팅을 선택하신 경우 요청사항을 작성해주세요.';
    }

    if (!allAgreed) {
      nextErrors.consent = '필수 약관에 모두 동의해주세요.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFormErrors(nextErrors);

      if (nextErrors.name || nextErrors.email || nextErrors.phone) {
        setReservationNotice('예약자 정보를 정확히 입력해주세요.');
        bookerSectionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
        if (nextErrors.name) {
          const targetInput = !lastName.trim()
            ? lastNameInputRef.current
            : firstNameInputRef.current;
          targetInput?.focus({ preventScroll: true });
        } else if (nextErrors.email) {
          emailInputRef.current?.focus({ preventScroll: true });
        } else {
          phoneInputRef.current?.focus({ preventScroll: true });
        }
        return;
      }

      if (
        nextErrors.cardOwner ||
        nextErrors.cardNumber ||
        nextErrors.expiry
      ) {
        setReservationNotice('결제 정보를 정확히 입력해주세요.');
        paymentSectionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
        if (nextErrors.cardOwner) {
          cardOwnerInputRef.current?.focus({ preventScroll: true });
        } else if (nextErrors.cardNumber) {
          const firstEmptyIdx = cardNumbers.findIndex(
            (segment) => !/^\d{4}$/.test(segment),
          );
          cardInputRefs.current[Math.max(0, firstEmptyIdx)]?.focus({
            preventScroll: true,
          });
        } else {
          expiryMonthInputRef.current?.focus({ preventScroll: true });
        }
        return;
      }

      if (nextErrors.specialRequest) {
        setReservationNotice('요청사항을 작성해주세요.');
        requestSectionRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
        textareaRef.current?.focus({ preventScroll: true });
        return;
      }

      setReservationNotice('필수 약관에 모두 동의해주세요.');
      consentSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      return;
    }

    setFormErrors({});
    setReservationNotice(null);
    setIsConfirmModalOpen(true);
  };

  return (
    <main className="reserve-page">
      <div
        className={`reserve-page__inner ${
          isComplete ? 'reserve-page__inner--complete' : ''
        }`}
      >
        <h1 className="reserve-page__title">RESERVATION</h1>

        {isComplete ? (
          <>
            <div className="reserve-complete__divider" aria-hidden="true" />
            <section className="reserve-complete" aria-label="예약 완료 안내">
              <h2 className="reserve-complete__title">
                예약이 성공적으로 완료되었습니다.
              </h2>
              <p className="reserve-complete__subtitle">
                예약 확인 안내는 입력하신 이메일로 전송됩니다.
              </p>
              <button
                type="button"
                className="reserve-complete__home-btn"
                onClick={() => (onBackHome ? onBackHome() : onNavigate?.('/'))}
              >
                메인으로
              </button>
            </section>
          </>
        ) : (
          <>
            <div className="reserve-page__layout">
          <div className="reserve-page__main">
            <section className="reserve-card" aria-label="객실 예약 정보">
              <div className="reserve-card__section">
                <h2 className="reserve-card__heading">예약 일정</h2>

                <div className="reserve-card__schedule-row">
                  <div className="reserve-card__schedule-col">
                    <span className="reserve-card__schedule-label">체크인</span>
                    <span className="reserve-card__schedule-value">
                      {formatDotDateWithDay(checkInDate)} 16:00
                    </span>
                  </div>

                  <span className="reserve-card__nights">{nights}박</span>

                  <div className="reserve-card__schedule-col">
                    <span className="reserve-card__schedule-label">
                      체크아웃
                    </span>
                    <span className="reserve-card__schedule-value">
                      {formatDotDateWithDay(displayCheckOut)} 11:00
                    </span>
                  </div>
                </div>
              </div>

              <div className="reserve-card__divider" aria-hidden="true" />

              <div className="reserve-card__section">
                <h2 className="reserve-card__heading">예약 인원</h2>

                <div className="reserve-card__guests-row">
                  <span>성인 {adults}</span>
                  <span aria-hidden="true">/</span>
                  <span>아동 {children}</span>
                </div>
              </div>

              <div className="reserve-card__divider" aria-hidden="true" />

              <div
                ref={bookerSectionRef}
                className="reserve-card__section reserve-card__section--anchor"
              >
                <h2 className="reserve-card__heading">예약자 정보</h2>

                    <div className="reserve-form">
                      <div className="reserve-form__row">
                        <label
                          htmlFor="reserve-last-name"
                          className="reserve-form__label"
                        >
                          <span
                            className="reserve-form__dot"
                            aria-hidden="true"
                          />
                          <span>성함</span>
                        </label>

                        <div className="reserve-form__control">
                          <div className="reserve-form__fields reserve-form__fields--name">
                            <input
                              ref={lastNameInputRef}
                              id="reserve-last-name"
                              type="text"
                              className={`reserve-form__input reserve-form__input--half ${
                                formErrors.name
                                  ? 'reserve-form__input--error'
                                  : ''
                              }`}
                              placeholder="성"
                              aria-label="성"
                              aria-invalid={Boolean(formErrors.name)}
                              value={lastName}
                              onChange={(e) => {
                                setLastName(e.target.value);
                                clearFieldError('name');
                              }}
                            />
                            <input
                              ref={firstNameInputRef}
                              id="reserve-first-name"
                              type="text"
                              className={`reserve-form__input reserve-form__input--half ${
                                formErrors.name
                                  ? 'reserve-form__input--error'
                                  : ''
                              }`}
                              placeholder="이름"
                              aria-label="이름"
                              aria-invalid={Boolean(formErrors.name)}
                              value={firstName}
                              onChange={(e) => {
                                setFirstName(e.target.value);
                                clearFieldError('name');
                              }}
                            />
                          </div>
                          {formErrors.name && (
                            <p className="reserve-form__error" role="alert">
                              {formErrors.name}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="reserve-form__row">
                        <label
                          htmlFor="reserve-email"
                          className="reserve-form__label"
                        >
                          <span
                            className="reserve-form__dot"
                            aria-hidden="true"
                          />
                          <span>이메일</span>
                        </label>

                        <div className="reserve-form__control">
                          <div className="reserve-form__fields">
                            <input
                              ref={emailInputRef}
                              id="reserve-email"
                              type="email"
                              className={`reserve-form__input reserve-form__input--full ${
                                formErrors.email
                                  ? 'reserve-form__input--error'
                                  : ''
                              }`}
                              placeholder="이메일 주소"
                              aria-invalid={Boolean(formErrors.email)}
                              value={email}
                              onChange={(e) => {
                                setEmail(e.target.value);
                                clearFieldError('email');
                              }}
                            />
                          </div>
                          {formErrors.email && (
                            <p className="reserve-form__error" role="alert">
                              {formErrors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="reserve-form__row">
                        <label
                          htmlFor="reserve-phone"
                          className="reserve-form__label"
                        >
                          <span
                            className="reserve-form__dot"
                            aria-hidden="true"
                          />
                          <span>전화번호</span>
                        </label>

                        <div className="reserve-form__control">
                          <div className="reserve-form__fields">
                            <input
                              ref={phoneInputRef}
                              id="reserve-phone"
                              type="tel"
                              inputMode="numeric"
                              className={`reserve-form__input reserve-form__input--full ${
                                formErrors.phone
                                  ? 'reserve-form__input--error'
                                  : ''
                              }`}
                              placeholder="-를 빼고 입력해주세요."
                              aria-invalid={Boolean(formErrors.phone)}
                              value={phone}
                              onChange={(e) => {
                                setPhone(e.target.value.replace(/\D/g, ''));
                                clearFieldError('phone');
                              }}
                            />
                          </div>
                          {formErrors.phone && (
                            <p className="reserve-form__error" role="alert">
                              {formErrors.phone}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="reserve-card__divider" aria-hidden="true" />

                  <div className="reserve-card__section">
                    <h2 className="reserve-card__heading">요금 상세</h2>

                    <div className="reserve-price">
                      <div className="reserve-price__row reserve-price__row--main">
                        <span>객실 요금</span>
                        <span className="reserve-price__amount">
                          {formatReserveWon(roomFeeTotal)}
                        </span>
                      </div>

                      <div className="reserve-price__nights">
                        {roomNightDates.map((nightIso) => (
                          <div key={nightIso} className="reserve-price__night-row">
                            <span>ㄴ {formatDotDateFull(nightIso)}</span>
                            <span className="reserve-price__amount">
                              {formatReserveWon(selectedRoom.nightlyPrice)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="reserve-price__row reserve-price__row--option">
                        <span>옵션</span>
                        <span className="reserve-price__amount">
                          {formatReserveWon(optionsFeeTotal)}
                        </span>
                      </div>

                      <div className="reserve-price__row reserve-price__row--discount">
                        <span>요금 할인</span>
                        <span className="reserve-price__amount">
                          {formatReserveWon(discountAmount)}
                        </span>
                      </div>

                      <div
                        className="reserve-price__divider"
                        aria-hidden="true"
                      />

                      <div className="reserve-price__total-row">
                        <span>총 결제 금액</span>
                        <span className="reserve-price__amount">
                          {formatReserveWon(totalPaymentAmount)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="reserve-card__divider" aria-hidden="true" />

                  <div
                    ref={paymentSectionRef}
                    className="reserve-card__section reserve-card__section--anchor"
                  >
                    <h2 className="reserve-card__heading">결제 정보</h2>

                    <div className="reserve-form">
                      <div className="reserve-form__row">
                        <label
                          htmlFor="reserve-card-owner"
                          className="reserve-form__label"
                        >
                          <span
                            className="reserve-form__dot"
                            aria-hidden="true"
                          />
                          <span>소유자 명</span>
                        </label>

                        <div className="reserve-form__control">
                          <div className="reserve-form__fields">
                            <input
                              ref={cardOwnerInputRef}
                              id="reserve-card-owner"
                              type="text"
                              className={`reserve-form__input reserve-form__input--owner ${
                                formErrors.cardOwner
                                  ? 'reserve-form__input--error'
                                  : ''
                              }`}
                              placeholder="이름"
                              aria-invalid={Boolean(formErrors.cardOwner)}
                              value={cardOwner}
                              onChange={(e) => {
                                setCardOwner(e.target.value);
                                clearFieldError('cardOwner');
                              }}
                            />
                          </div>
                          {formErrors.cardOwner && (
                            <p className="reserve-form__error" role="alert">
                              {formErrors.cardOwner}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="reserve-form__row">
                        <label
                          htmlFor="reserve-card-num-0"
                          className="reserve-form__label"
                        >
                          <span
                            className="reserve-form__dot"
                            aria-hidden="true"
                          />
                          <span>카드 번호</span>
                        </label>

                        <div className="reserve-form__control">
                          <div className="reserve-form__fields reserve-form__fields--card">
                            {cardNumbers.map((segment, index) => (
                              <input
                                key={`card-seg-${index}`}
                                ref={(el) => {
                                  cardInputRefs.current[index] = el;
                                }}
                                id={
                                  index === 0 ? 'reserve-card-num-0' : undefined
                                }
                                type="text"
                                inputMode="numeric"
                                maxLength={4}
                                aria-label={`카드 번호 ${index + 1}번째 4자리`}
                                aria-invalid={Boolean(formErrors.cardNumber)}
                                className={`reserve-form__input reserve-form__input--card ${
                                  formErrors.cardNumber
                                    ? 'reserve-form__input--error'
                                    : ''
                                }`}
                                placeholder="0000"
                                value={segment}
                                onChange={(e) =>
                                  handleCardNumberChange(index, e.target.value)
                                }
                              />
                            ))}
                          </div>
                          {formErrors.cardNumber && (
                            <p className="reserve-form__error" role="alert">
                              {formErrors.cardNumber}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="reserve-form__row">
                        <label
                          htmlFor="reserve-expiry-month"
                          className="reserve-form__label"
                        >
                          <span
                            className="reserve-form__dot"
                            aria-hidden="true"
                          />
                          <span>유효 기간</span>
                        </label>

                        <div className="reserve-form__control">
                          <div className="reserve-form__fields reserve-form__fields--expiry">
                            <input
                              ref={expiryMonthInputRef}
                              id="reserve-expiry-month"
                              type="text"
                              inputMode="numeric"
                              maxLength={2}
                              aria-label="유효 기간 월"
                              aria-invalid={Boolean(formErrors.expiry)}
                              className={`reserve-form__input reserve-form__input--card ${
                                formErrors.expiry
                                  ? 'reserve-form__input--error'
                                  : ''
                              }`}
                              placeholder="MM"
                              value={expiryMonth}
                              onChange={(e) => {
                                const digits = e.target.value
                                  .replace(/\D/g, '')
                                  .slice(0, 2);
                                setExpiryMonth(digits);
                                clearFieldError('expiry');
                                if (digits.length === 2) {
                                  expiryYearRef.current?.focus();
                                }
                              }}
                            />
                            <span
                              className="reserve-form__expiry-slash"
                              aria-hidden="true"
                            >
                              /
                            </span>
                            <input
                              ref={expiryYearRef}
                              type="text"
                              inputMode="numeric"
                              maxLength={2}
                              aria-label="유효 기간 연"
                              aria-invalid={Boolean(formErrors.expiry)}
                              className={`reserve-form__input reserve-form__input--card ${
                                formErrors.expiry
                                  ? 'reserve-form__input--error'
                                  : ''
                              }`}
                              placeholder="YY"
                              value={expiryYear}
                              onChange={(e) => {
                                setExpiryYear(
                                  e.target.value.replace(/\D/g, '').slice(0, 2),
                                );
                                clearFieldError('expiry');
                              }}
                            />
                          </div>
                          {formErrors.expiry && (
                            <p className="reserve-form__error" role="alert">
                              {formErrors.expiry}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="reserve-card__divider" aria-hidden="true" />

                  <div
                    ref={requestSectionRef}
                    className="reserve-card__section reserve-card__section--anchor"
                  >
                    <div className="reserve-card__request-head">
                      <label
                        htmlFor="reserve-request-input"
                        className="reserve-card__heading"
                      >
                        요청 사항
                      </label>
                      <span className="reserve-card__request-note">
                        *요청 사항은 별도 요금이 부과될 수 있습니다.
                      </span>
                    </div>

                    <textarea
                      ref={textareaRef}
                      id="reserve-request-input"
                      className={`reserve-card__textarea ${
                        formErrors.specialRequest
                          ? 'reserve-card__textarea--error'
                          : ''
                      }`}
                      placeholder={
                        hasAnniversarySetting
                          ? '예약자 성함, 연락처와 기념일 셋팅에 필요한 요청사항을 입력해주세요.'
                          : '요청사항을 입력해주세요.'
                      }
                      aria-invalid={Boolean(formErrors.specialRequest)}
                      rows={1}
                      value={specialRequest}
                      onChange={(e) => {
                        setSpecialRequest(e.target.value);
                        if (e.target.value.trim()) {
                          clearFieldError('specialRequest');
                        }
                      }}
                    />

                    {formErrors.specialRequest && (
                      <p className="reserve-form__error" role="alert">
                        {formErrors.specialRequest}
                      </p>
                    )}
                  </div>

                  <div className="reserve-card__divider" aria-hidden="true" />

                  <div
                    ref={consentSectionRef}
                    className="reserve-card__section reserve-card__section--anchor"
                  >
                    <h2 className="reserve-card__heading">
                      개인정보 수집 및 활용 동의
                    </h2>

                    <div className="reserve-consent">
                      {[
                        {
                          id: 'all',
                          label: '전체 동의',
                          checked: allAgreed,
                          onToggle: handleToggleAllConsents,
                          modal: null as PolicyModalType | null,
                        },
                        {
                          id: 'privacy',
                          label: '(필수) 개인정보 수집항목 및 이용 동의',
                          checked: agreePrivacy,
                          onToggle: () => {
                            setAgreePrivacy((prev) => {
                              const next = !prev;
                              if (next && agreeCancel) {
                                clearFieldError('consent');
                              }
                              return next;
                            });
                          },
                          modal: 'privacy' as PolicyModalType,
                        },
                        {
                          id: 'cancel',
                          label: '(필수) 예약 변경 및 취소 규정 동의',
                          checked: agreeCancel,
                          onToggle: () => {
                            setAgreeCancel((prev) => {
                              const next = !prev;
                              if (next && agreePrivacy) {
                                clearFieldError('consent');
                              }
                              return next;
                            });
                          },
                          modal: 'cancel' as PolicyModalType,
                        },
                      ].map((item) => (
                        <div
                          key={item.id}
                          className={`reserve-consent__row ${
                            item.modal ? 'reserve-consent__row--between' : ''
                          }`}
                        >
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={item.checked}
                            className="reserve-consent__check"
                            onClick={item.onToggle}
                          >
                            <span
                              className={`reserve-consent__box ${
                                item.checked
                                  ? 'reserve-consent__box--checked'
                                  : ''
                              }`}
                              aria-hidden="true"
                            >
                              {item.checked ? (
                                <svg
                                  width="13"
                                  height="13"
                                  viewBox="0 0 13 13"
                                  fill="none"
                                >
                                  <rect
                                    width="13"
                                    height="13"
                                    rx="1"
                                    fill="var(--sub-font2-color)"
                                  />
                                  <path
                                    d="M3.2 6.6L5.5 8.9L9.8 4.2"
                                    stroke="#F4F4F4"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              ) : (
                                <img
                                  src="/icons/check-box.svg"
                                  alt=""
                                  className="reserve-consent__icon"
                                />
                              )}
                            </span>
                            <span className="reserve-consent__label">
                              {item.label}
                            </span>
                          </button>

                          {item.modal && (
                            <button
                              type="button"
                              className="reserve-consent__detail-btn"
                              onClick={() => setActivePolicyModal(item.modal)}
                            >
                              자세히
                            </button>
                          )}
                        </div>
                      ))}
                    </div>

                    {formErrors.consent && (
                      <p className="reserve-form__error" role="alert">
                        {formErrors.consent}
                      </p>
                    )}
                  </div>
            </section>
          </div>

          <aside className="reserve-sidebar" aria-label="선택 객실 요약">
            <div className="reserve-summary-card">
              <h2 className="reserve-summary__room-name">
                {selectedRoom.name}
              </h2>

              <div className="reserve-summary__media">
                <img
                  src={selectedRoom.imageSrc}
                  alt={selectedRoom.imageAlt}
                  className="reserve-summary__img"
                />
              </div>

              <div className="reserve-summary__villa-row">
                <span className="reserve-summary__villa-name">
                  {selectedRoom.villaName}
                </span>
                <button
                  type="button"
                  className="reserve-summary__view-btn"
                  onClick={() => onNavigate?.(selectedRoom.href)}
                >
                  객실 보기
                </button>
              </div>

              <div className="reserve-summary__meta-row">
                <p className="reserve-summary__meta">{selectedRoom.meta}</p>
                <span className="reserve-summary__room-price">
                  {formatReserveWon(roomFeeTotal)}
                </span>
              </div>

              <p className="reserve-summary__details">
                {selectedRoom.details.map((token, idx) => (
                  <span
                    key={`${selectedRoom.id}-detail-${idx}`}
                    aria-hidden={token === '|' ? true : undefined}
                  >
                    {token}
                  </span>
                ))}
              </p>

              <p className="reserve-summary__benefit">{selectedRoom.benefit}</p>

              <div className="reserve-summary__options">
                <span className="reserve-summary__options-label">Option</span>
                {selectedOptions.length > 0 && (
                  <ul className="reserve-summary__options-list">
                    {selectedOptions.map((option) => (
                      <li
                        key={option.id}
                        className="reserve-summary__options-item"
                      >
                        <span className="reserve-summary__options-left">
                          <span className="reserve-summary__options-name">
                            {option.displayName}
                          </span>
                          <span className="reserve-summary__options-qty">
                            x{option.qty}
                          </span>
                        </span>
                        <span className="reserve-summary__options-price">
                          {formatReserveWon(option.price * option.qty)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="reserve-summary__divider" aria-hidden="true" />

              <div className="reserve-summary__total-row">
                <span className="reserve-summary__total-label">총액</span>
                <span className="reserve-summary__total-price">
                  {formatReserveWon(totalPaymentAmount)}
                </span>
              </div>

              <button
                type="button"
                className="reserve-sidebar__submit-btn"
                onClick={handleSummaryReserveClick}
              >
                예약하기
              </button>

              {reservationNotice && (
                <p
                  className={`reserve-sidebar__feedback ${
                    Object.keys(formErrors).length > 0
                      ? 'reserve-sidebar__feedback--error'
                      : ''
                  }`}
                  role="status"
                >
                  {reservationNotice}
                </p>
              )}
            </div>
          </aside>
        </div>

        <ul className="reserve-notices" aria-label="예약 유의사항">
          {RESERVE_NOTICES.map((notice) => (
            <li key={notice} className="reserve-notices__item">
              <img
                src="/icons/circle.svg"
                alt=""
                aria-hidden="true"
                className="reserve-notices__bullet"
              />
              <span className="reserve-notices__text">{notice}</span>
            </li>
          ))}
        </ul>
          </>
        )}
      </div>
      <PolicyModal
        activeModal={activePolicyModal}
        onClose={() => setActivePolicyModal(null)}
      />
      {isConfirmModalOpen && (
        <div
          className="reserve-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reserve-confirm-modal-title"
          onClick={() => setIsConfirmModalOpen(false)}
        >
          <div
            className="reserve-confirm-modal__dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              id="reserve-confirm-modal-title"
              className="reserve-confirm-modal__title"
            >
              예약을 확정하시겠습니까?
            </h3>

            <div className="reserve-confirm-modal__actions">
              <button
                type="button"
                className="reserve-confirm-modal__btn reserve-confirm-modal__btn--cancel"
                onClick={() => setIsConfirmModalOpen(false)}
              >
                취소
              </button>
              <button
                type="button"
                className="reserve-confirm-modal__btn reserve-confirm-modal__btn--confirm"
                onClick={() => {
                  resetOptions();
                  setIsConfirmModalOpen(false);
                  setReservationNotice(null);
                  setIsComplete(true);
                  window.scrollTo({ top: 0, behavior: 'auto' });
                }}
              >
                확정
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
