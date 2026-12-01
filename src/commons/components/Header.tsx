import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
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
  logoText?: string;
  navItems?: NavItem[];
  reserveLabel?: string;
  onReserveClick?: () => void;
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  {
    label: 'ABOUT',
    href: '#about',
    subItems: [
      { label: 'Brand Story', href: '#brand-story' },
      { label: 'ESG', href: '#esg' },
    ],
  },
  {
    label: 'SERVICE',
    href: '#service',
    subItems: [
      { label: 'House', href: '#house' },
      { label: 'Shala', href: '#shala' },
      { label: 'Cellar', href: '#cellar' },
    ],
  },
  {
    label: 'LODGE',
    href: '#lodge',
    subItems: [
      { label: 'Forest Villa', href: '#forest-villa' },
      { label: 'Stone Villa', href: '#stone-villa' },
      { label: 'Valley Suite', href: '#valley-suite' },
    ],
  },
  {
    label: 'INFO',
    href: '#info',
    subItems: [
      { label: 'Overview', href: '#overview' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Event', href: '#event' },
      { label: 'Inquiry', href: '#inquiry' },
    ],
  },
];

export function Header({
  variant = 'default',
  logoText = 'TEMENOS',
  navItems = DEFAULT_NAV_ITEMS,
  reserveLabel = '예약하기',
  onReserveClick,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isInKv, setIsInKv] = useState(variant === 'kv');
  const lastScrollY = useRef(0);

  useEffect(() => {
    const updateKvState = () => {
      if (variant !== 'kv') {
        setIsInKv(false);
        return;
      }

      const kvEl = document.getElementById('kv');
      if (kvEl) {
        const rect = kvEl.getBoundingClientRect();
        setIsInKv(rect.bottom > 80);
      } else {
        setIsInKv(window.scrollY < Math.max(1, window.innerHeight - 80));
      }
    };

    updateKvState();
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      updateKvState();

      const currentScrollY = window.scrollY;
      const diff = currentScrollY - lastScrollY.current;

      if (currentScrollY <= 80 || mobileOpen) {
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
    window.addEventListener('resize', updateKvState);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateKvState);
    };
  }, [mobileOpen, variant]);

  return (
    <>
      {variant !== 'kv' && (
        <div className="commons-header-spacer" aria-hidden="true" />
      )}
      <header
        className={`commons-header ${isInKv ? 'commons-header--kv' : ''} ${dropdownOpen ? 'commons-header--open' : ''} ${isHidden ? 'commons-header--hidden' : ''}`}
        onMouseEnter={() => {
          if (!isHidden) setDropdownOpen(true);
        }}
        onMouseLeave={() => setDropdownOpen(false)}
        onFocus={() => setDropdownOpen(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setDropdownOpen(false);
          }
        }}
      >
        <div className="commons-header__inner">
          <a href="#top" className="commons-header__logo aboreto-regular">
            {logoText}
          </a>

          <div className="commons-header__right">
            <nav className="commons-header__nav" aria-label="주 메뉴">
              <ul className="commons-header__nav-list">
                {navItems.map((item) => (
                  <li key={item.href} className="commons-header__nav-item">
                    <a
                      href={item.href}
                      className="commons-header__link aboreto-regular"
                    >
                      {item.label}
                    </a>

                    {item.subItems && item.subItems.length > 0 && (
                      <ul className="commons-header__submenu">
                        {item.subItems.map((subItem) => (
                          <li key={subItem.href}>
                            <a
                              href={subItem.href}
                              className="commons-header__sublink"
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

        {mobileOpen && (
          <div className="commons-header__mobile-drawer">
            <nav className="commons-header__mobile-nav" aria-label="모바일 메뉴">
              {navItems.map((item) => (
                <div key={item.href} className="commons-header__mobile-group">
                  <a
                    href={item.href}
                    className="commons-header__link aboreto-regular"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                  {item.subItems && item.subItems.length > 0 && (
                    <ul className="commons-header__mobile-subnav">
                      {item.subItems.map((subItem) => (
                        <li key={subItem.href}>
                          <a
                            href={subItem.href}
                            className="commons-header__sublink"
                            onClick={() => setMobileOpen(false)}
                          >
                            {subItem.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </nav>

            <button
              type="button"
              className="commons-header__reserve-btn"
              onClick={() => {
                setMobileOpen(false);
                onReserveClick?.();
              }}
            >
              {reserveLabel}
            </button>
          </div>
        )}
      </header>
    </>
  );
}
