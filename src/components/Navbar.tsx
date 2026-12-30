'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const eventDetailLinks = [
  { label: 'Agenda', href: '/event-detail/agenda' },
  { label: 'Venue', href: '/event-detail/venue' },
];

const aboutDccaiLinks = [
  { label: '2026 Theme', href: '/aboutus#theme' },
  { label: 'Who Should Attend', href: '/aboutus#who-should-attend' },
  { label: 'Key Takeaways', href: '/aboutus#key-takeaways' },
];

type AwardSubmenuId = 'winners' | 'partners' | 'speakers' | 'jury';

type AwardMenuLink = {
  label: string;
  href?: string;
  id?: AwardSubmenuId;
  children?: { label: string; href: string }[];
};

const leaderNextAwardLinks: AwardMenuLink[] = [
  {
    label: 'About LeaderNext',
    href: '/leadernext-award/about-leadernext',
  },
  {
    label: 'Process',
    href: '/leadernext-award/process',
  },
  // {
  //   id: 'winners',
  //   label: 'Winners',
  //   children: [
  //     { label: 'Winner 2026', href: '/winners/winner-2026' },
  //     { label: 'Winner 2025', href: '/winners/winner-2025' },
  //     { label: 'Winner 2024', href: '/winners/winner-2024' },
  //     { label: 'Winner 2023', href: '/winners/winner-2023' },
  //   ],
  // },
  // {
  //   id: 'partners',
  //   label: 'Partners',
  //   children: [
  //     // { label: 'Partners 2026', href: '/partners/partner-2026' },
  //     { label: 'Partners 2025', href: '/partners/partner-2025' },
  //     { label: 'Partners 2024', href: '/partners/partner-2024' },
  //     { label: 'Partners 2023', href: '/partners/partner-2023' },
  //   ],
  // },
  // {
  //   id: 'speakers',
  //   label: 'Speakers',
  //   children: [
  //     // { label: 'Speaker 2026', href: '/speakers/speaker-2026' },
  //     { label: 'Speaker 2025', href: '/speakers/speaker-2025' },
  //     { label: 'Speaker 2024', href: '/speakers/speaker-2024' },
  //     { label: 'Speaker 2023', href: '/speakers/speaker-2023' },
  //   ],
  // },
  {
    id: 'jury',
    label: 'Jury',
    children: [
      // { label: 'Jury 2026', href: '/jury/jury-2026' },
      { label: 'Jury 2025', href: '/jury/jury-2025' },
      { label: 'Jury 2024', href: '/jury/jury-2024' },
      { label: 'Jury 2023', href: '/jury/jury-2023' },
    ],
  },
  {
    label: 'Nomination',
    href: '/nominate',
  },
];

export default function Navbar() {
  const pathname = usePathname();

  const [isHidden, setIsHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [aboutDccaiOpen, setAboutDccaiOpen] = useState(false);
  const [leaderNextAwardOpen, setLeaderNextAwardOpen] = useState(false);
  const [openAwardSubmenu, setOpenAwardSubmenu] = useState<AwardSubmenuId | null>(null);
  const [eventDetailOpen, setEventDetailOpen] = useState(false);

  const [activeHash, setActiveHash] = useState('');

  const navbarRef = useRef<HTMLElement | null>(null);

  const aboutDccaiCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const eventDetailCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const leaderNextAwardCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isPartnerPage = pathname.startsWith('/partners');
  const isPartnerArchivePage = /^\/partners\/partner-(2023|2024|2025)$/.test(pathname);
  const isPartner2026Page = pathname === '/partners/partner-2026';
  const isEventDetailPage = pathname.startsWith('/event-detail');
  const isLeaderNextAwardPage =
    pathname.startsWith('/leadernext-award') ||
    pathname.startsWith('/winners') ||
    pathname.startsWith('/partners') ||
    pathname.startsWith('/speakers') ||
    pathname.startsWith('/jury/') ||
    pathname.startsWith('/nominate');

  const clearAllTimers = useCallback(() => {
    if (aboutDccaiCloseTimer.current) {
      clearTimeout(aboutDccaiCloseTimer.current);
      aboutDccaiCloseTimer.current = null;
    }

    if (eventDetailCloseTimer.current) {
      clearTimeout(eventDetailCloseTimer.current);
      eventDetailCloseTimer.current = null;
    }

    if (leaderNextAwardCloseTimer.current) {
      clearTimeout(leaderNextAwardCloseTimer.current);
      leaderNextAwardCloseTimer.current = null;
    }
  }, []);

  const openAboutDccai = () => {
    if (aboutDccaiCloseTimer.current) {
      clearTimeout(aboutDccaiCloseTimer.current);
    }

    aboutDccaiCloseTimer.current = null;
    setAboutDccaiOpen(true);
  };

  const closeAboutDccai = () => {
    if (aboutDccaiCloseTimer.current) {
      clearTimeout(aboutDccaiCloseTimer.current);
    }

    aboutDccaiCloseTimer.current = setTimeout(() => {
      setAboutDccaiOpen(false);
      aboutDccaiCloseTimer.current = null;
    }, 140);
  };

  const openEventDetail = () => {
    if (eventDetailCloseTimer.current) {
      clearTimeout(eventDetailCloseTimer.current);
    }

    eventDetailCloseTimer.current = null;
    setEventDetailOpen(true);
  };

  const closeEventDetail = () => {
    if (eventDetailCloseTimer.current) {
      clearTimeout(eventDetailCloseTimer.current);
    }

    eventDetailCloseTimer.current = setTimeout(() => {
      setEventDetailOpen(false);
      eventDetailCloseTimer.current = null;
    }, 140);
  };

  const openLeaderNextAward = () => {
    if (leaderNextAwardCloseTimer.current) {
      clearTimeout(leaderNextAwardCloseTimer.current);
    }

    leaderNextAwardCloseTimer.current = null;
    setLeaderNextAwardOpen(true);
  };

  const closeLeaderNextAward = () => {
    if (leaderNextAwardCloseTimer.current) {
      clearTimeout(leaderNextAwardCloseTimer.current);
    }

    leaderNextAwardCloseTimer.current = setTimeout(() => {
      setLeaderNextAwardOpen(false);
      setOpenAwardSubmenu(null);
      leaderNextAwardCloseTimer.current = null;
    }, 140);
  };

  const closeAllMenus = useCallback(() => {
    setMobileOpen(false);
    setAboutDccaiOpen(false);
    setLeaderNextAwardOpen(false);
    setOpenAwardSubmenu(null);
    setEventDetailOpen(false);
    setIsHidden(false);

    clearAllTimers();
  }, [clearAllTimers]);

  // Update active hash
  useEffect(() => {
    const updateHash = () => {
      setActiveHash(window.location.hash);
    };

    updateHash();

    window.addEventListener('hashchange', updateHash);

    return () => {
      window.removeEventListener('hashchange', updateHash);
    };
  }, []);

  // Hide navbar while scrolling down
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setIsHidden(currentScrollY > lastScrollY && currentScrollY > 100);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  // Close mobile menu when clicking outside navbar
  useEffect(() => {
    if (!mobileOpen) return;

    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      const target = event.target;

      if (target instanceof Node && navbarRef.current && !navbarRef.current.contains(target)) {
        closeAllMenus();
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick, {
      passive: true,
    });

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, [closeAllMenus, mobileOpen]);

  // Close dropdowns and clear timers on component unmount
  useEffect(() => {
    return () => {
      clearAllTimers();
    };
  }, [clearAllTimers]);

  return (
    <header
      ref={navbarRef}
      className={`navbar ${isHidden ? 'navbar-hide' : ''} ${mobileOpen ? 'mobile-open' : ''}`}
    >
      <div className="navbar-container">
        <Link href="/" className="navbar-logo" onClick={closeAllMenus}>
          <Image
            src="/assets/logo/DCCAI-Logo-Black.webp"
            alt="CORE Media"
            width={150}
            height={100}
            priority
          />
        </Link>

        <nav className={`navbar-menu ${mobileOpen ? 'open' : ''}`}>
          <div
            className={`nav-dropdown ${aboutDccaiOpen ? 'open' : ''}`}
            onMouseEnter={openAboutDccai}
            onMouseLeave={closeAboutDccai}
          >
            <button
              type="button"
              className={`nav-link ${pathname?.startsWith('/aboutus') ? 'active' : ''}`}
              aria-expanded={aboutDccaiOpen}
              onClick={() => setAboutDccaiOpen((open) => !open)}
            >
              About DCCAI
              <ChevronDown size={16} />
            </button>

            {aboutDccaiOpen && (
              <div
                className="mega-panel"
                onMouseEnter={openAboutDccai}
                onMouseLeave={closeAboutDccai}
              >
                <div className="mega-inner">
                  <div className="mega-column">
                    <ul>
                      {aboutDccaiLinks.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className={`mega-item ${pathname + activeHash === item.href ? 'active' : ''}`}
                            onClick={closeAllMenus}
                          >
                            <span className="mega-icon" aria-hidden />
                            <span>{item.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/register"
            className={`nav-link ${pathname === '/register' ? 'active' : ''}`}
            onClick={closeAllMenus}
          >
            Registration
          </Link>

          <div
            className={`nav-dropdown ${leaderNextAwardOpen ? 'open' : ''}`}
            onMouseEnter={openLeaderNextAward}
            onMouseLeave={closeLeaderNextAward}
          >
            <button
              type="button"
              className={`nav-link ${isLeaderNextAwardPage && !isPartner2026Page ? 'active' : ''}`}
              aria-expanded={leaderNextAwardOpen}
              onClick={() => setLeaderNextAwardOpen((open) => !open)}
            >
              LeadernNext Award
              <ChevronDown size={16} />
            </button>

            {leaderNextAwardOpen && (
              <div
                className="mega-panel award-mega-panel"
                onMouseEnter={openLeaderNextAward}
                onMouseLeave={closeLeaderNextAward}
              >
                <div className="mega-inner">
                  <div className="mega-column">
                    <ul>
                      {leaderNextAwardLinks.map((item) => {
                        const isSubmenuOpen = item.id === openAwardSubmenu;
                        const isSubmenuActive =
                          item.id === 'winners'
                            ? pathname.startsWith('/winners')
                            : item.id === 'partners'
                              ? pathname.startsWith('/partners')
                              : item.id === 'speakers'
                                ? pathname.startsWith('/speakers')
                                : item.id === 'jury'
                                  ? pathname.startsWith('/jury')
                                  : false;

                        return (
                          <li key={item.label}>
                            {item.children ? (
                              <div
                                className={`award-submenu ${isSubmenuOpen ? 'open' : ''}`}
                                onMouseEnter={() => setOpenAwardSubmenu(item.id ?? null)}
                                onMouseLeave={() => setOpenAwardSubmenu(null)}
                              >
                                <button
                                  type="button"
                                  className={`mega-item award-submenu-trigger ${isSubmenuActive ? 'active' : ''}`}
                                  aria-expanded={isSubmenuOpen}
                                  aria-haspopup="menu"
                                  onClick={() =>
                                    setOpenAwardSubmenu((open) =>
                                      open === item.id ? null : (item.id ?? null),
                                    )
                                  }
                                >
                                  <span className="mega-icon" aria-hidden />
                                  <span>{item.label}</span>
                                  <ChevronDown size={14} aria-hidden="true" />
                                </button>
                                {isSubmenuOpen && (
                                  <ul className="award-submenu-panel" role="menu">
                                    {item.children.map((child) => (
                                      <li key={child.href} role="none">
                                        <Link
                                          href={child.href}
                                          role="menuitem"
                                          className={`mega-item ${
                                            pathname === child.href ? 'active' : ''
                                          }`}
                                          onClick={closeAllMenus}
                                        >
                                          {child.label}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            ) : item.href ? (
                              <Link
                                href={item.href}
                                className={`mega-item ${pathname === item.href ? 'active' : ''}`}
                                onClick={closeAllMenus}
                              >
                                <span className="mega-icon" aria-hidden />
                                <span>{item.label}</span>
                              </Link>
                            ) : null}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/jury"
            scroll={true}
            className={`nav-link ${pathname === '/jury' ? 'active' : ''}`}
            onClick={closeAllMenus}
          >
            Jury
          </Link>

          <Link
            href="/speaker"
            scroll={true}
            className={`nav-link ${pathname === '/speaker' ? 'active' : ''}`}
            onClick={closeAllMenus}
          >
            Speakers
          </Link>

          <Link
            href="/partners/partner-2026"
            className={`nav-link ${isPartnerPage && !isPartnerArchivePage ? 'active' : ''}`}
            onClick={closeAllMenus}
          >
            Partners
          </Link>

          <div
            className={`nav-dropdown ${eventDetailOpen ? 'open' : ''}`}
            onMouseEnter={openEventDetail}
            onMouseLeave={closeEventDetail}
          >
            <button
              type="button"
              className={`nav-link ${isEventDetailPage ? 'active' : ''}`}
              aria-expanded={eventDetailOpen}
              onClick={() => setEventDetailOpen((open) => !open)}
            >
              Event Detail
              <ChevronDown size={16} />
            </button>

            {eventDetailOpen && (
              <div
                className="mega-panel"
                onMouseEnter={openEventDetail}
                onMouseLeave={closeEventDetail}
              >
                <div className="mega-inner">
                  <div className="mega-column">
                    <ul>
                      {eventDetailLinks.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className={`mega-item ${pathname === item.href ? 'active' : ''}`}
                            onClick={closeAllMenus}
                          >
                            <span className="mega-icon" aria-hidden />
                            <span>{item.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </nav>

        <div className="navbar-actions">
          <Link href="/#contact-section" className="talk-btn" onClick={closeAllMenus}>
            <span>Let’s Talk</span>

            <div className="talk-btn-icon">
              <ArrowUpRight size={18} />
            </div>
          </Link>

          <button
            type="button"
            className={`menu-btn ${mobileOpen ? 'open' : ''}`}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => {
              if (mobileOpen) {
                closeAllMenus();
              } else {
                setMobileOpen(true);
                setIsHidden(false);
              }
            }}
          >
            {mobileOpen ? <X size={22} strokeWidth={2} /> : <Menu size={22} strokeWidth={2} />}
          </button>
        </div>
      </div>
    </header>
  );
}
