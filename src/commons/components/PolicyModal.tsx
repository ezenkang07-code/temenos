import { useEffect } from 'react';
import './PolicyModal.css';

export type PolicyModalType = 'privacy' | 'cancel';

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

export const POLICY_MODAL_CONTENT: Record<PolicyModalType, PolicyModalContent> =
  {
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

export interface PolicyModalProps {
  activeModal: PolicyModalType | null;
  onClose: () => void;
}

export function PolicyModal({ activeModal, onClose }: PolicyModalProps) {
  useEffect(() => {
    if (!activeModal) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const content = POLICY_MODAL_CONTENT[activeModal];

  return (
    <div
      className="policy-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      onClick={onClose}
    >
      <div
        className="policy-modal__dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="policy-modal__close"
          aria-label="약관 팝업 닫기"
          onClick={onClose}
        >
          <img
            src="/icons/close-btn.svg"
            alt=""
            aria-hidden="true"
            className="policy-modal__close-icon"
          />
        </button>

        <div className="policy-modal__body">
          <h3 id="policy-modal-title" className="policy-modal__title">
            {content.title}
          </h3>

          <p className="policy-modal__intro">{content.intro}</p>

          <div className="policy-modal__sections">
            {content.sections.map((section) => (
              <section key={section.heading} className="policy-modal__section">
                <h4 className="policy-modal__section-title">
                  {section.heading}
                </h4>

                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="policy-modal__text">
                    {paragraph}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="policy-modal__list">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="policy-modal__list-item">
                        · {bullet}
                      </li>
                    ))}
                  </ul>
                )}

                {section.footerLines && (
                  <div className="policy-modal__footer-lines">
                    {section.footerLines.map((line) => (
                      <p key={line} className="policy-modal__text">
                        {line}
                      </p>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
