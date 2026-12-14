import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import './Header.css';

export interface SubNavItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  subItems?: SubNavItem[];
}

export interface HeaderProps {
  variant?: 'default' | 'kv';
  hideOnScroll?: boolean;
  logoText?: string;
  navItems?: NavItem[];
  reserveLabel?: string;
  onReserveClick?: () => void;
  onLogoClick?: () => void;
  onNavigate?: (path: string) => void;
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  {
    label: 'ABOUT',
    href: '/about/brand-story',
    subItems: [
      { label: 'Brand Story', href: '/about/brand-story' },
      { label: 'ESG', href: '/about/esg' },
    ],
  },
  {
    label: 'SERVICE',
    href: '/service/house',
    subItems: [
      { label: 'House', href: '/service/house' },
      { label: 'Shala', href: '/service/shala' },
      { label: 'Cellar', href: '/service/cellar' },
    ],
  },
  {
    label: 'LODGE',
    href: '/lodge',
    subItems: [
      { label: 'Our Villas', href: '/lodge' },
      { label: 'Forest Villa', href: '/lodge/forest-villa' },
      { label: 'Stone Villa', href: '/lodge/stone-villa' },
      { label: 'Valley Suite', href: '/lodge/valley-suite' },
    ],
  },
  {
    label: 'INFO',
    href: '/info/overview',
    subItems: [
      { label: 'Overview', href: '/info/overview' },
      { label: 'Notice', href: '/info/notice' },
      { label: 'Promotion', href: '/info/promotion' },
      { label: 'Inquiry', href: '/info/inquiry' },
    ],
  },
];

export function Header({
  variant = 'default',
  hideOnScroll = true,
  logoText = 'TEMENOS',
  navItems = DEFAULT_NAV_ITEMS,
  reserveLabel = '예약하기',
  onReserveClick,
  onLogoClick,
  onNavigate,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isInKv, setIsInKv] = useState(variant === 'kv');
  const headerRef = useRef<HTMLElement | null>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const getHeaderHeight = () => headerRef.current?.offsetHeight || 80;

    const updateKvState = () => {
      if (variant !== 'kv') {
        setIsInKv(false);
        return;
      }

      const headerHeight = getHeaderHeight();
      const kvEl = document.getElementById('kv');
      if (kvEl) {
        const rect = kvEl.getBoundingClientRect();
        setIsInKv(rect.bottom > headerHeight);
      } else {
        setIsInKv(window.scrollY < Math.max(1, window.innerHeight - headerHeight));
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 960) {
        setMobileOpen(false);
      }
      updateKvState();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setDropdownOpen(false);
      }
    };

    updateKvState();
    if (!hideOnScroll) {
      setIsHidden(false);
    }
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      updateKvState();

      if (!hideOnScroll) {
        setIsHidden(false);
        return;
      }

      const headerHeight = getHeaderHeight();
      const currentScrollY = window.scrollY;
      const diff = currentScrollY - lastScrollY.current;

      if (currentScrollY <= headerHeight || mobileOpen) {
        setIsHidden(false);
        lastScrollY.current = currentScrollY;
        return;
      }

      if (Math.abs(diff) < 6) {
        return;
      }

      if (diff > 0) {
        setIsHidden(true);
        setDropdownOpen(false);
      } else {
        setIsHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [hideOnScroll, mobileOpen, variant]);

  useEffect(() => {
    document.body.classList.toggle('commons-header-is-hidden', isHidden);
    return () => {
      document.body.classList.remove('commons-header-is-hidden');
    };
  }, [isHidden]);

  useEffect(() => {
    if (!mobileOpen) {
      setOpenMobileGroup(null);
    }
  }, [mobileOpen]);

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    if (onNavigate && href.startsWith('/')) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <>
      {variant !== 'kv' && (
        <div className="commons-header-spacer" aria-hidden="true" />
      )}
      <header
        ref={headerRef}
        className={`commons-header ${isInKv ? 'commons-header--kv' : ''} ${dropdownOpen ? 'commons-header--open' : ''} ${isHidden ? 'commons-header--hidden' : ''}`}
        onMouseEnter={() => {
          if (!isHidden && window.innerWidth > 960) setDropdownOpen(true);
        }}
        onMouseLeave={() => setDropdownOpen(false)}
        onFocus={() => {
          if (window.innerWidth > 960) setDropdownOpen(true);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setDropdownOpen(false);
          }
        }}
      >
        <div className="commons-header__inner">
          <a
            href="/"
            className="commons-header__logo aboreto-regular"
            onClick={(e) => {
              if (onLogoClick) {
                e.preventDefault();
                onLogoClick();
              }
            }}
          >
            {logoText}
          </a>

          <div className="commons-header__right">
            <nav className="commons-header__nav" aria-label="주 메뉴">
              <ul className="commons-header__nav-list">
                {navItems.map((item) => (
                  <li key={item.href} className="commons-header__nav-item">
                    <button
                      type="button"
                      className="commons-header__link commons-header__link-btn aboreto-regular"
                    >
                      {item.label}
                    </button>

                    {item.subItems && item.subItems.length > 0 && (
                      <ul className="commons-header__submenu">
                        {item.subItems.map((subItem) => (
                          <li key={subItem.href}>
                            <a
                              href={subItem.href}
                              className="commons-header__sublink"
                              onClick={(e) => handleLinkClick(e, subItem.href)}
                            >
                              {subItem.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              className="commons-header__reserve-btn"
              onClick={onReserveClick}
            >
              {reserveLabel}
            </button>
          </div>

          <button
            type="button"
            className="commons-header__menu-btn"
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div className="commons-header__dropdown-bg" aria-hidden="true" />
      </header>

      <div
        className={`commons-header__mobile-backdrop ${
          mobileOpen ? 'commons-header__mobile-backdrop--open' : ''
        }`}
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
      />

      <aside
        className={`commons-header__mobile-drawer ${
          isInKv ? 'commons-header__mobile-drawer--kv' : ''
        } ${mobileOpen ? 'commons-header__mobile-drawer--open' : ''}`}
        aria-label="모바일 전체 메뉴"
        aria-hidden={!mobileOpen}
      >
        <div className="commons-header__mobile-head">
          <button
            type="button"
            className="commons-header__mobile-close"
            aria-label="메뉴 닫기"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => setMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="commons-header__mobile-nav" aria-label="모바일 메뉴">
          {navItems.map((item) => {
            const hasSubItems = Boolean(item.subItems?.length);
            const isGroupOpen = openMobileGroup === item.label;

            return (
              <div key={item.href} className="commons-header__mobile-group">
                {hasSubItems ? (
                  <button
                    type="button"
                    className="commons-header__mobile-group-head commons-header__mobile-group-btn"
                    aria-label={`${item.label} 하위 메뉴 ${
                      isGroupOpen ? '접기' : '펼치기'
                    }`}
                    aria-expanded={isGroupOpen}
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={() =>
                      setOpenMobileGroup(isGroupOpen ? null : item.label)
                    }
                  >
                    <span className="commons-header__link aboreto-regular">
                      {item.label}
                    </span>
                    <span
                      className={`commons-header__mobile-toggle ${
                        isGroupOpen
                          ? 'commons-header__mobile-toggle--open'
                          : ''
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown size={18} />
                    </span>
                  </button>
                ) : (
                  <div className="commons-header__mobile-group-head">
                    <a
                      href={item.href}
                      className="commons-header__link aboreto-regular"
                      tabIndex={mobileOpen ? 0 : -1}
                      onClick={(e) => handleLinkClick(e, item.href)}
                    >
                      {item.label}
                    </a>
                  </div>
                )}

                {hasSubItems && (
                  <div
                    className={`commons-header__mobile-subnav-wrap ${
                      isGroupOpen
                        ? 'commons-header__mobile-subnav-wrap--open'
                        : ''
                    }`}
                    aria-hidden={!isGroupOpen}
                  >
                    <ul className="commons-header__mobile-subnav">
                      {item.subItems!.map((subItem) => (
                        <li key={subItem.href}>
                          <a
                            href={subItem.href}
                            className="commons-header__sublink"
                            tabIndex={mobileOpen && isGroupOpen ? 0 : -1}
                            onClick={(e) => handleLinkClick(e, subItem.href)}
                          >
                            {subItem.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <button
          type="button"
          className="commons-header__reserve-btn commons-header__reserve-btn--mobile"
          tabIndex={mobileOpen ? 0 : -1}
          onClick={() => {
            setMobileOpen(false);
            onReserveClick?.();
          }}
        >
          {reserveLabel}
        </button>
      </aside>
    </>
  );
}
