'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const partnerLinks = [
  { label: 'Partner 2026', href: '/partners/partner-2026' },
  // { label: 'Past Key Partner', href: '/partners/past-key-partner' },
];

const eventDetailLinks = [
  { label: 'Agenda', href: '/event-detail/agenda' },
  { label: 'Venue', href: '/event-detail/venue' },
];
const aboutDccaiLinks = [
  { label: '2026 Theme', href: '/aboutus#theme' },
  { label: 'Who Should Attend', href: '/aboutus#who-should-attend' },
  { label: 'Key Takeaways', href: '/aboutus#key-takeaways' },
];
const leaderNextAwardLinks = [
  {
    label: 'Process',
    href: '/leadernext-award/process',
  },
];

export default function Navbar() {
  const pathname = usePathname();

  const [isHidden, setIsHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  // const [winnersOpen, setWinnersOpen] = useState(false);
  // const [speakersOpen, setSpeakersOpen] = useState(false);
  const [aboutDccaiOpen, setAboutDccaiOpen] = useState(false);
  const [leaderNextAwardOpen, setLeaderNextAwardOpen] = useState(false);
  const [partnersOpen, setPartnersOpen] = useState(false);
  const [eventDetailOpen, setEventDetailOpen] = useState(false);

  const [activeHash, setActiveHash] = useState('');

  // const speakersCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const aboutDccaiCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const partnersCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const eventDetailCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const leaderNextAwardCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // const isWinnerPage = pathname.startsWith('/winners');
  // const isSpeakerPage = pathname.startsWith('/speakers');
  const isPartnerPage = pathname.startsWith('/partners');
  const isEventDetailPage = pathname.startsWith('/event-detail');
  // const isLeaderNextAwardPage = pathname.startsWith('/leader-next-award');
  const isLeaderNextAwardPage = pathname.startsWith('/leadernext-award');
  const openAboutDccai = () => {
    if (aboutDccaiCloseTimer.current) clearTimeout(aboutDccaiCloseTimer.current);
    aboutDccaiCloseTimer.current = null;
    setAboutDccaiOpen(true);
  };

  const closeAboutDccai = () => {
    if (aboutDccaiCloseTimer.current) clearTimeout(aboutDccaiCloseTimer.current);
    aboutDccaiCloseTimer.current = setTimeout(() => {
      setAboutDccaiOpen(false);
      aboutDccaiCloseTimer.current = null;
    }, 140);
  };

  const openPartners = () => {
    if (partnersCloseTimer.current) clearTimeout(partnersCloseTimer.current);
    partnersCloseTimer.current = null;
    setPartnersOpen(true);
  };

  const closePartners = () => {
    if (partnersCloseTimer.current) clearTimeout(partnersCloseTimer.current);
    partnersCloseTimer.current = setTimeout(() => {
      setPartnersOpen(false);
      partnersCloseTimer.current = null;
    }, 140);
  };

  const openEventDetail = () => {
    if (eventDetailCloseTimer.current) clearTimeout(eventDetailCloseTimer.current);
    eventDetailCloseTimer.current = null;
    setEventDetailOpen(true);
  };

  const closeEventDetail = () => {
    if (eventDetailCloseTimer.current) clearTimeout(eventDetailCloseTimer.current);
    eventDetailCloseTimer.current = setTimeout(() => {
      setEventDetailOpen(false);
      eventDetailCloseTimer.current = null;
    }, 140);
  };

  const openLeaderNextAward = () => {
    if (leaderNextAwardCloseTimer.current) clearTimeout(leaderNextAwardCloseTimer.current);

    leaderNextAwardCloseTimer.current = null;
    setLeaderNextAwardOpen(true);
  };

  const closeLeaderNextAward = () => {
    if (leaderNextAwardCloseTimer.current) clearTimeout(leaderNextAwardCloseTimer.current);

    leaderNextAwardCloseTimer.current = setTimeout(() => {
      setLeaderNextAwardOpen(false);
      leaderNextAwardCloseTimer.current = null;
    }, 140);
  };

  const closeAllMenus = () => {
    setMobileOpen(false);
    // setWinnersOpen(false);
    // setSpeakersOpen(false);
    setAboutDccaiOpen(false);
    setPartnersOpen(false);
    setEventDetailOpen(false);
    setIsHidden(false);
    if (aboutDccaiCloseTimer.current) clearTimeout(aboutDccaiCloseTimer.current);
  };

  useEffect(() => {
    const updateHash = () => {
      setActiveHash(window.location.hash);
    };

    updateHash();
    window.addEventListener('hashchange', updateHash);

    return () => window.removeEventListener('hashchange', updateHash);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsHidden(currentScrollY > lastScrollY && currentScrollY > 100);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);

      // if (speakersCloseTimer.current) clearTimeout(speakersCloseTimer.current);
      if (aboutDccaiCloseTimer.current) clearTimeout(aboutDccaiCloseTimer.current);
      if (partnersCloseTimer.current) clearTimeout(partnersCloseTimer.current);
    };
  }, [lastScrollY]);

  return (
    <header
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
            style={{ width: 'auto', height: 'auto' }}
          />
        </Link>

        <nav className={`navbar-menu ${mobileOpen ? 'open' : ''}`}>
          {/* <Link
            href="/"
            className={`nav-link ${pathname === '/' && activeHash === '' ? 'active' : ''}`}
            onClick={closeAllMenus}
          >
            Home
          </Link> */}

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

          <Link
            href="/nominate"
            className={`nav-link ${pathname === '/nominate' ? 'active' : ''}`}
            onClick={closeAllMenus}
          >
            Nomination
          </Link>

          <div
            className={`nav-dropdown ${leaderNextAwardOpen ? 'open' : ''}`}
            onMouseEnter={openLeaderNextAward}
            onMouseLeave={closeLeaderNextAward}
          >
            <button
              type="button"
              className={`nav-link ${isLeaderNextAwardPage ? 'active' : ''}`}
              aria-expanded={leaderNextAwardOpen}
              onClick={() => setLeaderNextAwardOpen((open) => !open)}
            >
              LeaderNext Award
              <ChevronDown size={16} />
            </button>

            {leaderNextAwardOpen && (
              <div
                className="mega-panel"
                onMouseEnter={openLeaderNextAward}
                onMouseLeave={closeLeaderNextAward}
              >
                <div className="mega-inner">
                  <div className="mega-column">
                    <ul>
                      {leaderNextAwardLinks.map((item) => (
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

          <div
            className={`nav-dropdown ${partnersOpen ? 'open' : ''}`}
            onMouseEnter={openPartners}
            onMouseLeave={closePartners}
          >
            <button
              type="button"
              className={`nav-link ${isPartnerPage ? 'active' : ''}`}
              aria-expanded={partnersOpen}
              onClick={() => setPartnersOpen((open) => !open)}
            >
              Partners
              <ChevronDown size={16} />
            </button>

            {partnersOpen && (
              <div className="mega-panel" onMouseEnter={openPartners} onMouseLeave={closePartners}>
                <div className="mega-inner">
                  <div className="mega-column">
                    <ul>
                      {partnerLinks.map((partner) => (
                        <li key={partner.href}>
                          <Link
                            href={partner.href}
                            className={`mega-item ${pathname === partner.href ? 'active' : ''}`}
                            onClick={closeAllMenus}
                          >
                            <span className="mega-icon" aria-hidden />
                            <span>{partner.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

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
            className={`menu-btn ${mobileOpen ? 'open' : ''}`}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => {
              setMobileOpen((s) => !s);
              setIsHidden(false);
            }}
          >
            {mobileOpen ? <X size={22} strokeWidth={2} /> : <Menu size={22} strokeWidth={2} />}
          </button>
        </div>
      </div>
    </header>
  );
}
