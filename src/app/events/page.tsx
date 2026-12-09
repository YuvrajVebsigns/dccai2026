// 'use client';

// import Image from 'next/image';
// import Link from 'next/link';
// import { useScrollAnimation } from '@/hooks/useScrollAnimation';
// import { useEffect, useState } from 'react';
// import {
//   fetchWebsiteEvents,
//   getWebsiteEventTitle,
//   getWebsiteEventSlug,
//   type WebsiteEvent,
// } from '@/services/events.service';
// import RegistrationClosedPage from '@/components/RegistrationClosedPage';

// type EventFilter = 'all' | 'online' | 'offline';

// function getSafeImageSrc(item: WebsiteEvent): string {
//   const image =
//     typeof item.image === 'string' && item.image.trim()
//       ? item.image
//       : typeof item.heroImage === 'string' && item.heroImage.trim()
//         ? item.heroImage
//         : typeof item.banner === 'string' && item.banner.trim()
//           ? item.banner
//           : '';

//   return image || '/assets/blogs/blog-1.webp';
// }

// function matchesEventFilter(event: WebsiteEvent, filter: EventFilter): boolean {
//   if (filter === 'all') return true;

//   if (typeof event.isOnline === 'boolean') {
//     return filter === (event.isOnline ? 'online' : 'offline');
//   }

//   if (typeof event.isOffline === 'boolean') {
//     return filter === (event.isOffline ? 'offline' : 'online');
//   }

//   const modeValues = [
//     event.mode,
//     event.eventMode,
//     event.eventType,
//     event.type,
//     event.format,
//     event.deliveryMode,
//     event.category,
//   ];

//   return modeValues.some(
//     (value) => typeof value === 'string' && new RegExp(`\\b${filter}\\b`, 'i').test(value),
//   );
// }

// export default function EventsPage() {
//   const [events, setEvents] = useState<WebsiteEvent[] | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [eventFilter, setEventFilter] = useState<EventFilter>('all');

//   const visibleEvents = (events ?? []).filter((event) => matchesEventFilter(event, eventFilter));

//   useEffect(() => {
//     let isMounted = true;

//     async function loadEvents() {
//       setIsLoading(true);

//       const data = await fetchWebsiteEvents();

//       if (isMounted) {
//         setEvents(Array.isArray(data) ? data : []);
//         setIsLoading(false);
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

//   if (!isLoading && events?.length === 0) {
//     return <RegistrationClosedPage />;
//   }

//   return (
//     <>
//       {/* <section className="blog-hero events-listing-hero">
//         <div className="blog-hero-media" ref={heroMediaRef}>
//           <Image
//             src="/assets/blogs/Heading.png"
//             alt="Events"
//             fill
//             priority
//             sizes="100vw"
//             className="blog-hero-image"
//           />
//         </div>

//         <div className="blog-hero-overlay" />

//         <div className="blog-hero-content" ref={heroContentRef}>

//           <div className="blog-breadcrumb">
//             <Link href="/" className="blog-breadcrumb-home">
//               <Image
//                 src="/assets/home/home.png" // Replace with your image path
//                 alt="Home"
//                 width={28}
//                 height={38}
//                 className="blog-home-icon"
//               />
//               <span>Home</span>
//             </Link>

//             <span>&gt;</span>

//             <p>Event</p>
//           </div>
//         </div>
//       </section> */}

//       <section className="blog-hero blog-listing-hero">
//         <div className="blog-hero-media" ref={heroMediaRef}>
//           <Image
//             src="/assets/blogs/Event page banner.png"
//             alt="Read Blog"
//             fill
//             sizes="calc(100vw - 32px)"
//             priority
//             className="blog-hero-image"
//           />
//         </div>

//         <div className="blog-hero-content" ref={heroContentRef}>
//           {/* <h1>Explore Insights</h1> */}

//           <div className="blog-breadcrumb">
//             <Link href="/" className="blog-breadcrumb-home">
//               <Image
//                 src="/assets/home/home.png" // Replace with your image path
//                 alt="Home"
//                 width={28}
//                 height={38}
//                 className="blog-home-icon"
//               />
//               <span>Home</span>
//             </Link>

//             <span>&gt;</span>

//             <p>Event</p>
//           </div>
//         </div>
//       </section>

//       <section className="project-section">
//         <div className="project-container">
//           <div className="events-filter-bar" role="group" aria-label="Filter events">
//             {(['all', 'online', 'offline'] as const).map((filter) => (
//               <button
//                 key={filter}
//                 type="button"
//                 onClick={() => setEventFilter(filter)}
//                 aria-pressed={eventFilter === filter}
//                 className={`events-filter-button${eventFilter === filter ? ' is-active' : ''}`}
//               >
//                 {filter}
//               </button>
//             ))}
//           </div>

//           {isLoading ? (
//             <div className="events-loading flex min-h-[300px] items-center justify-center">
//               <div
//                 className="h-12 w-12 animate-spin rounded-full border-4 border-[#f1dada] border-t-[#8e0101]"
//                 role="status"
//                 aria-label="Loading events"
//               />
//             </div>
//           ) : visibleEvents.length > 0 ? (
//             <div className="project-grid">
//               {visibleEvents.map((item: WebsiteEvent, index: number) => {
//                 const title = getWebsiteEventTitle(item);
//                 const slug = getWebsiteEventSlug(item);

//                 const imageSrc = getSafeImageSrc(item);
//                 const category =
//                   typeof item.category === 'string' && item.category.trim()
//                     ? item.category
//                     : 'Events';

//                 const ref = index % 2 === 0 ? leftRef : rightRef;

//                 return (
//                   <Link key={item.id || slug} href={`/events/${slug}`}>
//                     <div className="project-card" ref={ref}>
//                       <div className="project-image-wrap project-image-wrap--contain">
//                         <Image
//                           src={imageSrc}
//                           alt={title}
//                           fill
//                           sizes="(max-width: 768px) 100vw, (max-width: 1344px) 50vw, 608px"
//                           className="project-image project-image--contain"
//                           unoptimized
//                         />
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
//             <div className="events-empty-state">
//               <div className="events-empty-image-wrap">
//                 <Image
//                   src="/assets/event/noevents.webp"
//                   alt="No events available"
//                   fill
//                   sizes="(max-width: 640px) 100vw, 480px"
//                   className="events-empty-image"
//                 />
//               </div>
//             </div>
//           )}
//         </div>
//       </section>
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

/**
 * Identifies DCCAI / DCCAI World events
 * so they do not appear in the general events listing.
 */
function isDccaiEvent(event: WebsiteEvent): boolean {
  const rawEvent = event as Record<string, unknown>;

  const values = [
    rawEvent.title,
    rawEvent.name,
    rawEvent.slug,
    rawEvent.category,
    rawEvent.type,
    rawEvent.eventType,
    rawEvent.websiteName,
    rawEvent.website,
    rawEvent.domain,
    rawEvent.websiteDomain,
  ];

  const searchableText = values
    .filter((value): value is string => typeof value === 'string')
    .join(' ')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ');

  return (
    /\bdccai\b/.test(searchableText) ||
    /\bdccai world\b/.test(searchableText) ||
    /\bdigital transformation council\b/.test(searchableText)
  );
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

  // Exclude DCCAI events before applying the selected event filter.
  const visibleEvents =
    events
      ?.filter((event) => !isDccaiEvent(event))
      .filter((event) => matchesEventFilter(event, eventFilter)) ?? [];

  useEffect(() => {
    let isMounted = true;

    async function loadEvents() {
      try {
        setIsLoading(true);

        const data = await fetchWebsiteEvents();

        if (isMounted) {
          setEvents(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        // console.error('Failed to load events:', error);

        if (isMounted) {
          setEvents([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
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

  // Preserve the existing registration-closed page behavior.
  if (!isLoading && visibleEvents.length === 0 && events?.length === 0) {
    return <RegistrationClosedPage />;
  }

  return (
    <>
      <section className="blog-hero blog-listing-hero">
        <div className="blog-hero-media" ref={heroMediaRef}>
          <Image
            src="/assets/blogs/Event page banner.png"
            alt="Read Blog"
            fill
            sizes="calc(100vw - 32px)"
            priority
            className="blog-hero-image"
          />
        </div>

        <div className="blog-hero-content" ref={heroContentRef}>
          <div className="blog-breadcrumb">
            <Link href="/" className="blog-breadcrumb-home">
              <Image
                src="/assets/home/home.png"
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
            // ) : (
            //   <div className="events-empty-state">
            //     <div className="events-empty-image-wrap">
            //       <Image
            //         src="/assets/event/noevents.webp"
            //         alt="No events available"
            //         fill
            //         sizes="(max-width: 640px) 100vw, 480px"
            //         className="events-empty-image"
            //       />
            //     </div>
            //   </div>
            // )}

            <div className="events-empty-state">
              <div className="events-empty-image-wrap">
                <Image
                  src={
                    eventFilter === 'online'
                      ? '/assets/event/Online Events.png'
                      : eventFilter === 'offline'
                        ? '/assets/event/Offline Events.png'
                        : '/assets/event/noevents.webp'
                  }
                  alt={
                    eventFilter === 'online'
                      ? 'No online events available'
                      : eventFilter === 'offline'
                        ? 'No offline events available'
                        : 'No events available'
                  }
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
