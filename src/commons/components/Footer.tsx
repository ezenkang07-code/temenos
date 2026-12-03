import type { MouseEvent } from 'react';
import './Footer.css';

export interface FooterSubItem {
  label: string;
  href: string;
}

export interface FooterNavColumn {
  title: string;
  items: FooterSubItem[];
}

export interface FooterProps {
  logoText?: string;
  email?: string;
  location?: string;
  phone?: string;
  navColumns?: FooterNavColumn[];
  copyright?: string;
  companyLine?: string;
  addressLine?: string;
  businessNumberLine?: string;
  instagramHref?: string;
  kakaoHref?: string;
  onLogoClick?: () => void;
  onNavigate?: (path: string) => void;
}

const DEFAULT_FOOTER_COLUMNS: FooterNavColumn[] = [
  {
    title: 'ABOUT',
    items: [
      { label: 'Brand Story', href: '/about/brand-story' },
      { label: 'ESG', href: '/about/esg' },
    ],
  },
  {
    title: 'SERVICE',
    items: [
      { label: 'House', href: '/service/house' },
      { label: 'Shala', href: '/service/shala' },
      { label: 'Cellar', href: '/service/cellar' },
    ],
  },
  {
    title: 'LODGE',
    items: [
      { label: 'Forest Villa', href: '/lodge/forest-villa' },
      { label: 'Stone Villa', href: '/lodge/stone-villa' },
      { label: 'Valley Suite', href: '/lodge/valley-suite' },
    ],
  },
  {
    title: 'INFO',
    items: [
      { label: 'Overview', href: '/info/overview' },
      { label: 'Notice', href: '/info/notice' },
      { label: 'Promotion', href: '/info/promotion' },
      { label: 'Inquiry', href: '/info/inquiry' },
    ],
  },
];

export function Footer({
  logoText = 'TEMENOS',
  email = 'temenos0os@tmenos.com',
  location = 'Yangpyeong',
  phone = '+82 02-123-4567',
  navColumns = DEFAULT_FOOTER_COLUMNS,
  copyright = '© 2026 Temenos House. All Rights Reserved.',
  companyLine = '주식회사 테메노스 | 대표이사 OOO',
  addressLine = '경기도 양평군 서종면 문호숲길 45',
  businessNumberLine = '사업자 등록 번호 : 123-456-7890',
  instagramHref = 'https://www.instagram.com',
  kakaoHref = 'https://pf.kakao.com',
  onLogoClick,
  onNavigate,
}: FooterProps) {
  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (onNavigate && href.startsWith('/')) {
      event.preventDefault();
      onNavigate(href);
    }
  };
  return (
    <footer className="commons-footer">
      <div className="commons-footer__inner">
        <div className="commons-footer__top">
          <div className="commons-footer__brand-col">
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

          <nav className="commons-footer__nav" aria-label="푸터 메뉴">
            {navColumns.map((column) => (
              <div key={column.title} className="commons-footer__nav-col">
                <h3 className="commons-footer__nav-title">{column.title}</h3>
                <ul className="commons-footer__nav-list">
                  {column.items.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="commons-footer__nav-link"
                        onClick={(e) => handleLinkClick(e, item.href)}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="commons-footer__bottom">
          <p className="commons-footer__copyright">{copyright}</p>

          <div className="commons-footer__meta">
            <div className="commons-footer__company">
              <p className="commons-footer__company-line">{companyLine}</p>
              <p className="commons-footer__company-line">{addressLine}</p>
              <p className="commons-footer__company-line">
                {businessNumberLine}
              </p>
            </div>

            <div className="commons-footer__meta-bottom">
              <div className="commons-footer__policies">
                <a
                  href="/info/inquiry"
                  className="commons-footer__policy-link"
                  onClick={(e) => handleLinkClick(e, '/info/inquiry')}
                >
                  문의하기
                </a>
                <span aria-hidden="true">|</span>
                <a href="#terms" className="commons-footer__policy-link">
                  이용약관
                </a>
                <span aria-hidden="true">|</span>
                <a href="#privacy" className="commons-footer__policy-link">
                  개인정보처리방침
                </a>
              </div>

              <div className="commons-footer__sns">
                <a
                  href={instagramHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="commons-footer__sns-link"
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
                  href={kakaoHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="KakaoTalk"
                  className="commons-footer__sns-link"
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
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
