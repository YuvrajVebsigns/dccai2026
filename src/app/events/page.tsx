// 'use client';

// import Image from 'next/image';
// import Link from 'next/link';
// import { useScrollAnimation } from '@/hooks/useScrollAnimation';
// import { useEffect, useState } from 'react';
// import { fetchWebsiteEvents, WebsiteEvent } from '@/services/events.service';

// export default function EventsPage() {
//   const [events, setEvents] = useState<WebsiteEvent[] | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     let isMounted = true;

//     async function loadEvents() {
//       setIsLoading(true);
//       setError(null);

//       try {
//         console.log('Starting to load events...');

//         // fetchWebsiteEvents will handle token auth internally
//         const data = await fetchWebsiteEvents();

//         console.log('Events loaded:', data);

//         if (isMounted) {
//           if (Array.isArray(data) && data.length > 0) {
//             setEvents(data);
//             setError(null);
//           } else {
//             setEvents([]);
//             // Don't show error if we got empty array - that's normal
//             setError(null);
//           }
//         }
//       } catch (err) {
//         console.error('Error loading events:', err);

//         if (isMounted) {
//           let errorMessage = 'Failed to load events';

//           if (err instanceof Error) {
//             errorMessage = err.message;
//           } else if (typeof err === 'object' && err !== null && 'message' in err) {
//             errorMessage = String((err as { message: unknown }).message);
//           }

//           console.error('Error details:', { err, errorMessage });
//           setError(errorMessage);
//           setEvents([]);
//         }
//       } finally {
//         if (isMounted) {
//           setIsLoading(false);
//         }
//       }
//     }

//     loadEvents();

//     return () => {
//       isMounted = false;
//     };
//   }, []);

//   const heroMediaRef = useScrollAnimation<HTMLDivElement>({
//     animationClass: 'animate-fade-in-right',
//     initialTransform: 'translateX(40px)',
//     threshold: 0.12,
//     once: false,
//   });

//   const heroContentRef = useScrollAnimation<HTMLDivElement>({
//     animationClass: 'animate-fade-in-left',
//     initialTransform: 'translateX(-40px)',
//     threshold: 0.12,
//     once: false,
//   });

//   const leftRef = useScrollAnimation<HTMLDivElement>({
//     animationClass: 'animate-fade-in-left',
//     initialTransform: 'translateX(-40px)',
//     threshold: 0.12,
//     once: false,
//   });

//   const rightRef = useScrollAnimation<HTMLDivElement>({
//     animationClass: 'animate-fade-in-right',
//     initialTransform: 'translateX(40px)',
//     threshold: 0.12,
//     once: false,
//   });

//   return (
//     <>
//       <section className="blog-hero">
//         <div className="blog-hero-media" ref={heroMediaRef}>
//           <Image
//             src="/assets/blogs/blog-1.webp"
//             alt="Events"
//             fill
//             priority
//             className="blog-hero-image"
//           />
//         </div>

//         <div className="blog-hero-overlay"></div>

//         <div className="blog-hero-content" ref={heroContentRef}>
//           <h1>Event Calendar</h1>

//           <div className="blog-breadcrumb">
//             <Link href="/" className="blog-breadcrumb-home">
//               🏦 Home
//             </Link>

//             <span>&gt;</span>

//             <p>Events</p>
//           </div>
//         </div>
//       </section>

//       <section className="project-section">
//         <div className="project-container">
//           {isLoading ? (
//             <div className="events-loading" style={{ padding: '60px 20px', textAlign: 'center' }}>
//               Loading events…
//             </div>
//           ) : error ? (
//             <div className="events-error" style={{ padding: '60px 20px', textAlign: 'center', color: '#d11f26' }}>
//               <p><strong>Unable to Load Events</strong></p>
//               <p style={{ fontSize: '14px', marginTop: '10px', opacity: 0.8 }}>
//                 {error}
//               </p>
//               <p style={{ fontSize: '12px', marginTop: '15px', opacity: 0.6 }}>
//                 Try refreshing the page or check your internet connection.
//               </p>
//               <button
//                 onClick={() => window.location.reload()}
//                 style={{
//                   marginTop: '20px',
//                   padding: '10px 20px',
//                   background: '#d11f26',
//                   color: 'white',
//                   border: 'none',
//                   borderRadius: '4px',
//                   cursor: 'pointer',
//                 }}
//               >
//                 Refresh Page
//               </button>
//             </div>
//           ) : events && events.length > 0 ? (
//             <div className="project-grid">
//               {events.map((item: WebsiteEvent, index: number) => {
//                 const title = String(item.title ?? item.name ?? item.eventName ?? 'Event');
//                 const slug =
//                   item.id && typeof item.id === 'string'
//                     ? String(item.id)
//                     : title
//                         .toLowerCase()
//                         .replace(/\s+/g, '-')
//                         .replace(/[^a-z0-9-]/g, '');

//                 const imageSrc = String(
//                   item.image ?? item.heroImage ?? item.banner ?? '/assets/blogs/blog-1.webp',
//                 );
//                 const category = String(item.category ?? 'Events');

//                 const ref = index % 2 === 0 ? leftRef : rightRef;

//                 return (
//                   <Link key={slug} href={`/events/${slug}`}>
//                     <div className="project-card" ref={ref}>
//                       <div className="project-image-wrap">
//                         <Image src={imageSrc} alt={title} fill className="project-image" unoptimized />
//                       </div>

//                       <div className="project-overlay">
//                         <span className="project-category">{category}</span>

//                         <div className="project-content">
//                           <h3>{title}</h3>
//                         </div>
//                       </div>
//                     </div>
//                   </Link>
//                 );
//               })}
//             </div>
//           ) : (
//             <div className="events-empty" style={{ padding: '60px 20px', textAlign: 'center' }}>
//               No events available at the moment.
//             </div>
//           )}
//         </div>
//       </section>

//       {/* Duplicate the two events below (downside) with animations */}
//       {/* <section className="project-section">
//         <div className="project-container">
//           <div className="project-top-bar">
//             <h6 className="project-subtitle">⬢ More Events</h6>
//           </div>

//           <div className="project-grid">
//             {Array.from({ length: 2 }, () => customEvents)
//               .flat()
//               .map((item, index) => {
//                 const variant = index % 2 === 0 ? 'animate-fade-in-left' : 'animate-fade-in-right';

//                 return <AnimatedEventCard key={`${item.title}-dup-${index}`} item={item} index={index} variant={variant} />;
//               })}
//           </div>
//         </div>
//       </section> */}
//     </>
//   );
// }

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useEffect, useState } from 'react';
import {
  fetchWebsiteEvents,
  getWebsiteEventTitle,
  getWebsiteEventSlug,
  isDccaiEvent,
  type WebsiteEvent,
} from '@/services/events.service';
import RegistrationClosedPage from '@/components/RegistrationClosedPage';

type EventFilter = 'all' | 'online' | 'offline';

function getSafeImageSrc(item: WebsiteEvent): string {
  const image =
    typeof item.image === 'string' && item.image.trim()
      ? item.image
      : typeof item.heroImage === 'string' && item.heroImage.trim()
        ? item.heroImage
        : typeof item.banner === 'string' && item.banner.trim()
          ? item.banner
          : '';

  return image || '/assets/blogs/blog-1.webp';
}

function matchesEventFilter(event: WebsiteEvent, filter: EventFilter): boolean {
  if (filter === 'all') return true;

  if (typeof event.isOnline === 'boolean') {
    return filter === (event.isOnline ? 'online' : 'offline');
  }

  if (typeof event.isOffline === 'boolean') {
    return filter === (event.isOffline ? 'offline' : 'online');
  }

  const modeValues = [
    event.mode,
    event.eventMode,
    event.eventType,
    event.type,
    event.format,
    event.deliveryMode,
    event.category,
  ];

  return modeValues.some(
    (value) => typeof value === 'string' && new RegExp(`\\b${filter}\\b`, 'i').test(value),
  );
}

export default function EventsPage() {
  const [events, setEvents] = useState<WebsiteEvent[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [eventFilter, setEventFilter] = useState<EventFilter>('all');

  const visibleEvents = (events ?? []).filter(
    (event) => !isDccaiEvent(event) && matchesEventFilter(event, eventFilter),
  );

  useEffect(() => {
    let isMounted = true;

    async function loadEvents() {
      setIsLoading(true);

      const data = await fetchWebsiteEvents();

      if (isMounted) {
        setEvents(Array.isArray(data) ? data : []);
        setIsLoading(false);
      }
    }

    loadEvents();

    return () => {
      isMounted = false;
    };
  }, []);

  const heroMediaRef = useScrollAnimation<HTMLDivElement>({
    animationClass: 'animate-fade-in-right',
    initialTransform: 'translateX(40px)',
    threshold: 0.12,
    once: false,
  });

  const heroContentRef = useScrollAnimation<HTMLDivElement>({
    animationClass: 'animate-fade-in-left',
    initialTransform: 'translateX(-40px)',
    threshold: 0.12,
    once: false,
  });

  const leftRef = useScrollAnimation<HTMLDivElement>({
    animationClass: 'animate-fade-in-left',
    initialTransform: 'translateX(-40px)',
    threshold: 0.12,
    once: false,
  });

  const rightRef = useScrollAnimation<HTMLDivElement>({
    animationClass: 'animate-fade-in-right',
    initialTransform: 'translateX(40px)',
    threshold: 0.12,
    once: false,
  });

  if (!isLoading && events?.length === 0) {
    return <RegistrationClosedPage />;
  }

  return (
    <>
      <section className="blog-hero events-listing-hero">
        <div className="blog-hero-media" ref={heroMediaRef}>
          <Image
            src="/assets/blogs/blog-1.webp"
            alt="Events"
            fill
            priority
            sizes="100vw"
            className="blog-hero-image"
          />
        </div>

        <div className="blog-hero-overlay" />

        <div className="blog-hero-content" ref={heroContentRef}>
          <h1>Event Calendar</h1>

          <div className="blog-breadcrumb">
            <Link href="/" className="blog-breadcrumb-home">
              <Image
                src="/assets/home/home.png" // Replace with your image path
                alt="Home"
                width={28}
                height={38}
                className="blog-home-icon"
              />
              <span>Home</span>
            </Link>

            <span>&gt;</span>

            <p>Event</p>
          </div>
        </div>
      </section>

      <section className="project-section">
        <div className="project-container">
          <div className="events-filter-bar" role="group" aria-label="Filter events">
            {(['all', 'online', 'offline'] as const).map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setEventFilter(filter)}
                aria-pressed={eventFilter === filter}
                className={`events-filter-button${eventFilter === filter ? ' is-active' : ''}`}
              >
                {filter}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="events-loading flex min-h-[300px] items-center justify-center">
              <div
                className="h-12 w-12 animate-spin rounded-full border-4 border-[#f1dada] border-t-[#8e0101]"
                role="status"
                aria-label="Loading events"
              />
            </div>
          ) : visibleEvents.length > 0 ? (
            <div className="project-grid">
              {visibleEvents.map((item: WebsiteEvent, index: number) => {
                const title = getWebsiteEventTitle(item);
                const slug = getWebsiteEventSlug(item);

                const imageSrc = getSafeImageSrc(item);
                const category =
                  typeof item.category === 'string' && item.category.trim()
                    ? item.category
                    : 'Events';

                const ref = index % 2 === 0 ? leftRef : rightRef;

                return (
                  <Link key={item.id || slug} href={`/events/${slug}`}>
                    <div className="project-card" ref={ref}>
                      <div className="project-image-wrap project-image-wrap--contain">
                        <Image
                          src={imageSrc}
                          alt={title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1344px) 50vw, 608px"
                          className="project-image project-image--contain"
                          unoptimized
                        />
                      </div>

                      <div className="project-overlay">
                        <span className="project-category">{category}</span>

                        <div className="project-content">
                          <h3>{title}</h3>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="events-empty-state">
              <div className="events-empty-image-wrap">
                <Image
                  src="/assets/event/noevents.webp"
                  alt="No events available"
                  fill
                  sizes="(max-width: 640px) 100vw, 480px"
                  className="events-empty-image"
                />
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
