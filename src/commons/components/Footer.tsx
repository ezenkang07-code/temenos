import { useState, type MouseEvent } from 'react';
import { PolicyModal, type PolicyModalType } from './PolicyModal';
import './Footer.css';

export interface FooterProps {
  logoText?: string;
  email?: string;
  location?: string;
  phone?: string;
  copyright?: string;
  companyLine?: string;
  addressLine?: string;
  businessNumberLine?: string;
  instagramHref?: string;
  kakaoHref?: string;
  onLogoClick?: () => void;
  onNavigate?: (path: string) => void;
}

export function Footer({
  logoText = 'TEMENOS',
  email = 'temenos0os@tmenos.com',
  location = 'Yangpyeong',
  phone = '+82 02-123-4567',
  copyright = '© 2026 Temenos House. All Rights Reserved.',
  companyLine = '주식회사 테메노스 | 대표이사 OOO',
  addressLine = '경기도 양평군 서종면 문호숲길 45',
  businessNumberLine = '사업자 등록 번호 : 123-456-7890',
  onLogoClick,
  onNavigate,
}: FooterProps) {
  const [activePolicyModal, setActivePolicyModal] =
    useState<PolicyModalType | null>(null);

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (onNavigate && href.startsWith('/')) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  const handleScrollToTop = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="commons-footer">
      <div className="commons-footer__inner">
        <div className="commons-footer__top">
          <a
            href="/"
            className="commons-footer__logo aboreto-regular"
            onClick={(e) => {
              if (onLogoClick) {
                e.preventDefault();
                onLogoClick();
              }
            }}
          >
            {logoText}
          </a>
        </div>

        <div className="commons-footer__bottom">
          <div className="commons-footer__bottom-left">
            <div className="commons-footer__company">
              <p className="commons-footer__company-line">{companyLine}</p>
              <p className="commons-footer__company-line">{addressLine}</p>
              <p className="commons-footer__company-line">
                {businessNumberLine}
              </p>
            </div>

            <ul className="commons-footer__contact-list">
              <li className="commons-footer__contact-item">
                <img
                  src="/icons/e-mail-icon.svg"
                  alt=""
                  aria-hidden="true"
                  width={15}
                  height={12}
                  className="commons-footer__icon"
                />
                <a
                  href={`mailto:${email}`}
                  className="commons-footer__contact-link"
                >
                  {email}
                </a>
              </li>

              <li className="commons-footer__contact-item">
                <img
                  src="/icons/location-icon.svg"
                  alt=""
                  aria-hidden="true"
                  width={12}
                  height={15}
                  className="commons-footer__icon"
                />
                <span>{location}</span>
              </li>

              <li className="commons-footer__contact-item">
                <img
                  src="/icons/call-icon.svg"
                  alt=""
                  aria-hidden="true"
                  width={15}
                  height={14}
                  className="commons-footer__icon"
                />
                <a
                  href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                  className="commons-footer__contact-link"
                >
                  {phone}
                </a>
              </li>
            </ul>
          </div>

          <div className="commons-footer__meta">
            <div className="commons-footer__sns">
              <a
                href="#top"
                aria-label="Instagram (페이지 상단으로 이동)"
                className="commons-footer__sns-link"
                onClick={handleScrollToTop}
              >
                <img
                  src="/icons/insta-icon.svg"
                  alt=""
                  aria-hidden="true"
                  width={15}
                  height={15}
                  className="commons-footer__icon"
                />
              </a>
              <a
                href="#top"
                aria-label="KakaoTalk (페이지 상단으로 이동)"
                className="commons-footer__sns-link"
                onClick={handleScrollToTop}
              >
                <img
                  src="/icons/kakao-icon.svg"
                  alt=""
                  aria-hidden="true"
                  width={15}
                  height={15}
                  className="commons-footer__icon"
                />
              </a>
            </div>

            <div className="commons-footer__policies">
              <a
                href="/info/inquiry"
                className="commons-footer__policy-link"
                onClick={(e) => handleLinkClick(e, '/info/inquiry')}
              >
                문의하기
              </a>
              <span aria-hidden="true">|</span>
              <button
                type="button"
                className="commons-footer__policy-link"
                onClick={() => setActivePolicyModal('cancel')}
              >
                이용약관
              </button>
              <span aria-hidden="true">|</span>
              <button
                type="button"
                className="commons-footer__policy-link"
                onClick={() => setActivePolicyModal('privacy')}
              >
                개인정보처리방침
              </button>
            </div>

            <p className="commons-footer__copyright">{copyright}</p>
          </div>
        </div>
      </div>

      <PolicyModal
        activeModal={activePolicyModal}
        onClose={() => setActivePolicyModal(null)}
      />
    </footer>
  );
}
