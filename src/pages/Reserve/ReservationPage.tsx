import { Fragment, useEffect, useRef, useState } from 'react';
import { addDaysToIso } from '../../components/ScheduleDatePicker';
import type { SubMenuPageProps } from '../About';
import {
  formatDotDateWithDay,
  getNightCount,
  useLodgeReservation,
} from '../Lodge/lodgeReservationStore';
import './ReservationPage.css';

interface ReserveOptionVariant {
  id: string;
  label?: string;
  price: number;
  maxQty?: number;
}

interface ReserveOptionItem {
  id: string;
  title: string;
  subtitle: string;
  variants: readonly ReserveOptionVariant[];
}

interface ReserveOptionCategory {
  id: string;
  heading: string;
  items: readonly ReserveOptionItem[];
}

const RESERVE_OPTION_CATEGORIES: readonly ReserveOptionCategory[] = [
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
          { id: 'spa-60', label: '60분', price: 27000, maxQty: 1 },
          { id: 'spa-90', label: '90분', price: 37000, maxQty: 1 },
        ],
      },
      {
        id: 'yoga-program',
        title: '요가 프로그램',
        subtitle: '1시간 10분 Class',
        variants: [{ id: 'yoga-program', price: 20000, maxQty: 1 }],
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
        variants: [{ id: 'valet-parking', price: 60000, maxQty: 1 }],
      },
      {
        id: 'late-checkout',
        title: '레이트 체크아웃',
        subtitle: '최대 14:00까지 연장 가능',
        variants: [{ id: 'late-checkout', price: 60000, maxQty: 1 }],
      },
    ],
  },
];

function formatOptionPrice(amount: number): string {
  return `+ ${amount.toLocaleString('ko-KR')} KRW`;
}

function formatReserveWon(amount: number): string {
  return `₩${amount.toLocaleString('ko-KR')}`;
}

function formatDotDateFull(isoDate: string): string {
  return isoDate.replace(/-/g, '.');
}

type PolicyModalType = 'privacy' | 'cancel';

type ReservationErrorField =
  | 'name'
  | 'email'
  | 'phone'
  | 'cardOwner'
  | 'cardNumber'
  | 'expiry'
  | 'consent';

type ReservationErrors = Partial<Record<ReservationErrorField, string>>;

interface PolicyModalSection {
  heading: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
  footerLines?: readonly string[];
}

interface PolicyModalContent {
  title: string;
  intro: string;
  sections: readonly PolicyModalSection[];
}

const POLICY_MODAL_CONTENT: Record<PolicyModalType, PolicyModalContent> = {
  privacy: {
    title: '개인정보처리방침',
    intro:
      "주식회사 TEMENOS(이하 '회사')는 「개인정보 보호법」 제30조에 따라\n정보주체의 개인정보를 보호하고 관련 고충을 신속하고 원활하게\n처리하기 위하여 다음과 같이 개인정보처리방침을 수립·공개합니다.",
    sections: [
      {
        heading: '1. 수집하는 개인정보 항목',
        paragraphs: [
          '회사는 프라이빗 하우스 예약, 웰니스·스파 프로그램 이용 및 상\n담을 위해 아래와 같은 개인정보를 수집할 수 있습니다.',
        ],
        bullets: [
          '이름',
          '연락처',
          '이메일 주소',
          '투숙·예약 정보(객실/빌라·스파·다이닝 예약 및 동반 인원 정보)',
          '희망 일정 및 문의 내용',
          '접속 로그, 기기 정보 및 쿠키 정보',
        ],
      },
      {
        heading: '2. 개인정보 수집 및 이용 목적',
        paragraphs: ['회사는 수집한 개인정보를 다음 목적을 위해 활용합니다.'],
        bullets: [
          '객실·빌라, 웰니스·스파 및 다이닝 패키지 예약·이용 관리',
          '멤버십·이벤트 및 프라이빗 프로그램 안내',
          '고객 문의 응대 및 고충 처리',
          '공지사항 전달 및 리조트 서비스 운영·개선',
        ],
      },
      {
        heading: '3. 개인정보 보유 및 이용 기간',
        paragraphs: [
          '원칙적으로 개인정보 수집 및 이용 목적이 달성된 후에는 해당 정보를\n지체 없이 파기합니다. 단, 관계 법령에 따라 보존할 필요가 있는 경우\n일정 기간 보관합니다.',
        ],
        bullets: [
          '계약 및 대금결제 기록 : 5년',
          '소비자 불만 및 분쟁처리 기록 : 3년',
          '예약·멤버십 및 일반 상담 문의 기록 : 1년',
        ],
      },
      {
        heading: '4. 개인정보의 제3자 제공',
        paragraphs: [
          '회사는 원활한 투숙·프로그램 제공 및 부대 서비스 운영을 위해 필요한\n최소한의 범위 내에서 제휴 업체 및 서비스 제공사에 예약자 정보를\n제공할 수 있으며, 그 외의 경우 이용자의 동의 없이\n외부에 제공하지 않습니다.',
        ],
      },
      {
        heading: '5. 이용자의 권리 행사 방법',
        paragraphs: [
          '이용자는 언제든지 자신의 개인정보를 조회하거나 수정·삭제를\n요청할 수 있으며, 아래 개인정보 보호담당자를 통해 문의하실 수\n있습니다.',
        ],
        footerLines: [
          '담당부서 : TEMENOS 고객지원팀',
          '이메일 : support@temenos.com',
          '연락처 : 1588-0000',
        ],
      },
    ],
  },
  cancel: {
    title: '예약 변경 및 취소 규정',
    intro:
      "주식회사 TEMENOS(이하 '회사')는 투명하고 공정한 리조트 숙박 및\n웰니스 프로그램 운영을 위해 「전자상거래법」 및 관계 법령에 따라\n다음과 같이 예약 변경 및 취소·환불 규정을 수립·안내합니다.",
    sections: [
      {
        heading: '1. 예약 변경 안내',
        paragraphs: [
          '투숙 일정, 빌라 타입 및 스파·다이닝 프로그램 변경은 체크인\n3일 전까지 컨시어지 또는 마이페이지를 통해 가능합니다.',
        ],
        bullets: [
          '이용일 3일 전까지 변경 시: 별도 수수료 없이 1회 무료\n변경 가능 (단, 성수기·주말 및 객실 등급 차액 발생 시 추가 결제 필요)',
          '이용일 2일 전 ~ 당일 변경 시: 프라이빗 객실 정비 및 웰니스·다이닝\n사전 준비 완료로 인해 일정·상품 변경 불가 (취소 후 재예약 진행)',
        ],
      },
      {
        heading: '2. 예약 취소 및 환불 규정',
        paragraphs: [
          '예약 취소 시점에 따라 아래의 위약금(취소 수수료)이 부과되며,\n차액을 환불해 드립니다.',
        ],
        bullets: [
          '이용일 7일 전까지 취소: 결제 금액의 100% 환불 (수수료 없음)',
          '이용일 6일 ~ 4일 전 취소: 결제 금액의 80% 환불 (위약금 20%)',
          '이용일 3일 ~ 2일 전 취소: 결제 금액의 50% 환불 (위약금 50%)',
          '이용일 1일 전 취소: 결제 금액의 20% 환불 (위약금 80%)',
          '이용 당일 취소 및 노쇼(No-Show): 환불 불가',
        ],
      },
      {
        heading: '3. 천재지변 및 불가항력 사유',
        paragraphs: [
          '기상청의 태풍·폭설·호우 경보 발령 등 천재지변으로 인해 정상적인\n리조트 접근 및 시설 이용이 불가능하다고 회사가 판단하는 경우,\n증빙 확인 후 수수료 없이 전액 환불 또는 투숙 일정 연기가 가능합니다.\n(단순 우천 및 개인 변심은 일반 취소 규정이 적용됩니다.)',
        ],
      },
      {
        heading: '4. 체크인 거부 및 이용 제한',
        paragraphs: [
          '리조트 체크인(입실) 시 아래 사유가 발생할 경우 당일 취소로 간주\n되어 투숙 및 시설 이용이 제한되며, 결제 금액은 환불되지 않습니\n다.',
        ],
        bullets: [
          '예약자 본인 확인이 불가능하거나 유효한 신분증을 미지참한 경우',
          '사전 협의 없이 최대 수용 인원을 초과하여 입실을 시도하는 경우',
          '과도한 음주·소란 또는 안전·위생 수칙 위반으로 다른 투숙객의\n프라이빗한 휴식을 현저히 저해할 우려가 있는 경우',
        ],
      },
      {
        heading: '5. 조기 체크아웃 및 연장 안내',
        bullets: [
          '고객 사정으로 예정된 체크아웃 시간보다 조기 퇴실하는 경우,\n미사용 잔여 시간에 대한 요금은 환불되지 않습니다.',
          '체크아웃 연장을 희망하실 경우 퇴실 예정 시간 최소 6시간 전까지\n컨시어지에 사전 승인 및 추가 결제를 완료해야 하며,\n사전 협의 없는 지연 퇴실 시 시간당 초과 요금 및 페널티가 부과됩니다.',
        ],
      },
    ],
  },
};

const RESERVE_NOTICES: readonly string[] = [
  '모든 웰니스 프로그램 및 프라이빗 다이닝 옵션은 사전 예약 및 결제 완료 후 이용 가능합니다.',
  '선택하신 독채 빌라 타입 및 투숙 일정에 따라 제공되는 시즌 프로그램과 포함 혜택이 상이할 수 있습니다.',
  '원시림 보호와 화재 예방을 위해 전 객실 및 단지 내 모든 구역에서 개인 화기 사용과 흡연을 엄격히 금합니다.',
  '모든 투숙객의 온전한 정적과 생태계 보존을 위해 반려동물 동반 입실은 사전 문의 후 가능합니다.',
  '객실 내 원목 가구, 도자기 다기 등 비치된 기물의 파손 및 분실 시 별도의 복구 또는 배상 비용이 청구될 수 있습니다.',
  '예약 및 추가 옵션의 취소·변경은 체크인 7일 전까지 가능하며, 이후에는 위약금 또는 수수료가 발생할 수 있습니다.',
];

export function ReservationPage({ onBackHome, onNavigate }: SubMenuPageProps) {
  const { checkInDate, displayCheckOut, adults, children, selectedRoom } =
    useLodgeReservation();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [optionQuantities, setOptionQuantities] = useState<
    Record<string, number>
  >({});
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
  const consentSectionRef = useRef<HTMLDivElement | null>(null);
  const lastNameInputRef = useRef<HTMLInputElement | null>(null);
  const firstNameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const phoneInputRef = useRef<HTMLInputElement | null>(null);
  const cardOwnerInputRef = useRef<HTMLInputElement | null>(null);
  const expiryMonthInputRef = useRef<HTMLInputElement | null>(null);
  const nights = getNightCount(checkInDate, displayCheckOut);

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
  }, [specialRequest, step]);

  useEffect(() => {
    if (!activePolicyModal && !isConfirmModalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePolicyModal(null);
        setIsConfirmModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePolicyModal, isConfirmModalOpen]);

  const handleToggleAllConsents = () => {
    const nextValue = !allAgreed;
    setAgreePrivacy(nextValue);
    setAgreeCancel(nextValue);
    if (nextValue) {
      clearFieldError('consent');
    }
  };

  const handleSummaryReserveClick = () => {
    if (step === 1) {
      setReservationNotice(null);
      setFormErrors({});
      setStep(2);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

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

  const handleAdjustOption = (
    variantId: string,
    delta: number,
    maxQty?: number,
  ) => {
    setOptionQuantities((prev) => {
      const current = prev[variantId] ?? 0;
      const nextRaw = current + delta;
      const clamped =
        maxQty !== undefined
          ? Math.max(0, Math.min(maxQty, nextRaw))
          : Math.max(0, nextRaw);
      return { ...prev, [variantId]: clamped };
    });
  };

  return (
    <main className="reserve-page">
      <div
        className={`reserve-page__inner ${
          step === 3 ? 'reserve-page__inner--complete' : ''
        }`}
      >
        <h1 className="reserve-page__title">RESERVATION</h1>

        {step === 3 ? (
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

              {step === 1 ? (
                <>
                  <div className="reserve-card__section">
                    <h2 className="reserve-card__heading">옵션 선택</h2>
                    <p className="reserve-card__option-desc">
                      숙박 시 제공되는 옵션을 선택해주세요.
                    </p>

                    <div className="reserve-options">
                      {RESERVE_OPTION_CATEGORIES.map(
                        (category, categoryIdx) => (
                          <Fragment key={category.id}>
                            {categoryIdx > 0 && (
                              <div
                                className="reserve-options__divider"
                                aria-hidden="true"
                              />
                            )}

                            <div className="reserve-options__category">
                              <h3 className="reserve-options__category-title">
                                {category.heading}
                              </h3>

                              <div className="reserve-options__list">
                                {category.items.map((item) => (
                                  <div
                                    key={item.id}
                                    className="reserve-option__row"
                                  >
                                    <div className="reserve-option__left">
                                      <span className="reserve-option__title">
                                        {item.title}
                                      </span>
                                      <span className="reserve-option__sub">
                                        {item.subtitle}
                                      </span>
                                    </div>

                                    <div className="reserve-option__variants">
                                      {item.variants.map((variant) => {
                                        const qty =
                                          optionQuantities[variant.id] ?? 0;
                                        const isMaxed =
                                          variant.maxQty !== undefined &&
                                          qty >= variant.maxQty;

                                        return (
                                          <div
                                            key={variant.id}
                                            className="reserve-option__variant"
                                          >
                                            {variant.label ? (
                                              <span className="reserve-option__variant-label">
                                                {variant.label}
                                              </span>
                                            ) : null}

                                            <span className="reserve-option__price">
                                              {formatOptionPrice(variant.price)}
                                            </span>

                                            <div className="reserve-option__stepper">
                                              <button
                                                type="button"
                                                className="reserve-option__stepper-btn"
                                                disabled={qty <= 0}
                                                aria-label={`${item.title}${variant.label ? ` ${variant.label}` : ''} 수량 감소`}
                                                onClick={() =>
                                                  handleAdjustOption(
                                                    variant.id,
                                                    -1,
                                                    variant.maxQty,
                                                  )
                                                }
                                              >
                                                -
                                              </button>
                                              <span className="reserve-option__stepper-qty">
                                                {qty}
                                              </span>
                                              <button
                                                type="button"
                                                className="reserve-option__stepper-btn"
                                                disabled={isMaxed}
                                                aria-label={`${item.title}${variant.label ? ` ${variant.label}` : ''} 수량 증가`}
                                                onClick={() =>
                                                  handleAdjustOption(
                                                    variant.id,
                                                    1,
                                                    variant.maxQty,
                                                  )
                                                }
                                              >
                                                +
                                              </button>
                                            </div>
                                          </div>
                                        );
                                      })}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </Fragment>
                        ),
                      )}
                    </div>
                  </div>

                  <div className="reserve-card__divider" aria-hidden="true" />

                  <div className="reserve-card__section">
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
                      className="reserve-card__textarea"
                      placeholder="요청사항을 입력해주세요."
                      rows={1}
                      value={specialRequest}
                      onChange={(e) => setSpecialRequest(e.target.value)}
                    />
                  </div>
                </>
              ) : (
                <>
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
                                    fill="#20201D"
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
                </>
              )}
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

              <p className="reserve-summary__meta">{selectedRoom.meta}</p>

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
                        <span className="reserve-summary__options-name">
                          {option.displayName}
                        </span>
                        <span className="reserve-summary__options-qty">
                          x {option.qty}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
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
      {activePolicyModal && (
        <div
          className="reserve-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reserve-modal-title"
          onClick={() => setActivePolicyModal(null)}
        >
          <div
            className="reserve-modal__dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="reserve-modal__close"
              aria-label="약관 팝업 닫기"
              onClick={() => setActivePolicyModal(null)}
            >
              <img
                src="/icons/close-btn.svg"
                alt=""
                aria-hidden="true"
                className="reserve-modal__close-icon"
              />
            </button>

            <div className="reserve-modal__body">
              <h3 id="reserve-modal-title" className="reserve-modal__title">
                {POLICY_MODAL_CONTENT[activePolicyModal].title}
              </h3>

              <p className="reserve-modal__intro">
                {POLICY_MODAL_CONTENT[activePolicyModal].intro}
              </p>

              <div className="reserve-modal__sections">
                {POLICY_MODAL_CONTENT[activePolicyModal].sections.map(
                  (section) => (
                    <section
                      key={section.heading}
                      className="reserve-modal__section"
                    >
                      <h4 className="reserve-modal__section-title">
                        {section.heading}
                      </h4>

                      {section.paragraphs?.map((paragraph) => (
                        <p key={paragraph} className="reserve-modal__text">
                          {paragraph}
                        </p>
                      ))}

                      {section.bullets && (
                        <ul className="reserve-modal__list">
                          {section.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="reserve-modal__list-item"
                            >
                              · {bullet}
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.footerLines && (
                        <div className="reserve-modal__footer-lines">
                          {section.footerLines.map((line) => (
                            <p key={line} className="reserve-modal__text">
                              {line}
                            </p>
                          ))}
                        </div>
                      )}
                    </section>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      )}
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
                  setIsConfirmModalOpen(false);
                  setReservationNotice(null);
                  setStep(3);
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
