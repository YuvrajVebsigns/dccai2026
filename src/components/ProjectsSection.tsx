// 'use client';

// import Image from 'next/image';
// import Link from 'next/link';
// import { ArrowUpRight } from 'lucide-react';
// import { useState, useEffect } from 'react';
// import { useScrollAnimation } from '@/hooks/useScrollAnimation';
// import {
//   fetchWebsiteEvents,
//   getWebsiteEventSlug,
//   type WebsiteEvent,
// } from '@/services/events.service';

// // function getStoredWebsiteId(): string | undefined {
// //   if (typeof window === 'undefined') return undefined;

// //   try {
// //     const raw = window.localStorage.getItem('websiteAuth');
// //     if (!raw) return undefined;

// //     const parsed: unknown = JSON.parse(raw);
// //     if (typeof parsed === 'object' && parsed !== null && 'websiteId' in parsed) {
// //       const websiteId = (parsed as { websiteId?: unknown }).websiteId;
// //       return typeof websiteId === 'string' ? websiteId : undefined;
// //     }
// //   } catch {
// //     return undefined;
// //   }

// //   return undefined;
// // }

// export default function ProjectsSection() {
//   // const [activeVideo, setActiveVideo] = useState<number | null>(null);

//   const [events, setEvents] = useState<WebsiteEvent[] | null>(null);

//   useEffect(() => {
//     fetchWebsiteEvents()
//       .then((data) => {
//         if (Array.isArray(data) && data.length) setEvents(data);
//         else setEvents([]);
//       })
//       .catch(() => setEvents([]));
//   }, []);

//   // const videos = [
//   //   {
//   //     category: 'Videos',
//   //     title: 'Interactive Learning Platform',
//   //     videoUrl: 'https://www.youtube.com/embed/o4LM01aE1PQ',
//   //   },
//   //   {
//   //     category: 'Videos',
//   //     title: 'Environmental Impact Dashboard',
//   //     videoUrl: 'https://www.youtube.com/embed/aQbU67vShTo',
//   //   },
//   // ];

//   const customLeftRef = useScrollAnimation<HTMLDivElement>({
//     animationClass: 'animate-fade-in-left',
//     initialTransform: 'translateX(-40px)',
//     threshold: 0.12,
//   });

//   const customRightRef = useScrollAnimation<HTMLDivElement>({
//     animationClass: 'animate-fade-in-right',
//     initialTransform: 'translateX(40px)',
//     threshold: 0.12,
//   });

//   if (events?.length === 0) return null;

//   // const videoLeftRef = useScrollAnimation<HTMLDivElement>({
//   //   animationClass: 'animate-fade-in-left',
//   //   initialTransform: 'translateX(-40px)',
//   //   threshold: 0.12,
//   // });

//   // const videoRightRef = useScrollAnimation<HTMLDivElement>({
//   //   animationClass: 'animate-fade-in-right',
//   //   initialTransform: 'translateX(40px)',
//   //   threshold: 0.12,
//   // });

//   return (
//     <section className="project-section home-events-section">
//       <div className="project-container">
//         <div className="project-heading">
//           {/* <h2 className="project-title">
//             Our Work <span>Highlights.</span>
//           </h2> */}
//         </div>

//         <div className="project-top-bar">
//           <h6 className="project-subtitle">
//             <Image
//               src="/assets/icon.png"
//               alt="Custom Events"
//               width={20}
//               height={20}
//               className="expertise-label-icon"
//             />
//             <span>EVENTS</span>
//           </h6>

//           {/* <Link href="/events" className="talk-btn1">
//             <span>More Events</span>
//             <div className="talk-btn-icon">
//               <ArrowUpRight size={18} />
//             </div>
//           </Link> */}

//           <Link href="/events" className="blogs-more-btn">
//             <span>More Events </span>

//             <span className="blogs-more-icon">
//               <ArrowUpRight size={16} />
//             </span>
//           </Link>
//         </div>

//         <div className="project-grid">
//           {events === null ? (
//             <div className="events-loading col-span-full flex min-h-[300px] items-center justify-center">
//               <div
//                 className="h-12 w-12 animate-spin rounded-full border-4 border-[#f1dada] border-t-[#8e0101]"
//                 role="status"
//                 aria-label="Loading events"
//               />
//             </div>
//           ) : (
//             // show only the first two events
//             events.slice(0, 2).map((item: WebsiteEvent, index: number) => {
//               const title = String(
//                 item.title ??
//                   (item['name'] as unknown) ??
//                   (item['eventName'] as unknown) ??
//                   'Event',
//               );
//               const slug = getWebsiteEventSlug(item);

//               const imageSrc = item.image || '/assets/blogs/blog-1.webp';
//               const category = String(item.category ?? 'Events');

//               return (
//                 <Link key={item.id || slug} href={`/events/${slug}`}>
//                   <div className="project-card" ref={index === 0 ? customLeftRef : customRightRef}>
//                     <div className="project-image-wrap project-image-wrap--contain">
//                       <Image
//                         src={imageSrc}
//                         alt={title}
//                         fill
//                         sizes="(max-width: 768px) 100vw, (max-width: 1344px) 50vw, 608px"
//                         className="project-image project-image--contain"
//                         unoptimized
//                       />
//                     </div>

//                     <div className="project-overlay">
//                       <span className="project-category">{category}</span>

//                       <div className="project-content">
//                         <h3>{title}</h3>
//                       </div>
//                     </div>
//                   </div>
//                 </Link>
//               );
//             })
//           )}
//         </div>
//         {/*
//         <div className="project-top-bar">
//           <h6 className="project-subtitle">⬢ Video Showcase</h6>

//           <Link href="/videos" className="talk-btn">
//             <span>More Videos</span>
//             <div className="talk-btn-icon">
//               <ArrowUpRight size={18} />
//             </div>
//           </Link>
//         </div> */}

//         {/* <div className="project-grid">
//           {videos.map((item, index) => (
//             <div
//               key={index}
//               className="project-card"
//               ref={index === 0 ? videoLeftRef : videoRightRef}
//             > */}
//         {/* <div className="project-video-wrap" style={{ position: 'relative' }}>
//                 <iframe
//                   key={activeVideo === index ? `play-${index}` : `pause-${index}`}
//                   src={
//                     activeVideo === index
//                       ? `${item.videoUrl}?autoplay=1&rel=0`
//                       : `${item.videoUrl}?rel=0`
//                   }
//                   title={item.title}
//                   loading="lazy"
//                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                   allowFullScreen
//                 />

//                 {activeVideo !== index && (
//                   <div
//                     onClick={() => setActiveVideo(index)}
//                     style={{
//                       position: 'absolute',
//                       inset: 0,
//                       cursor: 'pointer',
//                       zIndex: 5,
//                     }}
//                   />
//                 )}
//               </div> */}

//         {/* <div className="project-overlay">
//                 <span className="project-category">{item.category}</span>

//                 <div className="project-content">
//                   <h3>{item.title}</h3>
//                 </div>
//               </div> */}
//         {/* </div>
//           ))}
//         </div> */}
//       </div>
//     </section>
//   );
// }

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import {
  fetchWebsiteEvents,
  getWebsiteEventSlug,
  type WebsiteEvent,
} from '@/services/events.service';

function isDccaiEvent(event: WebsiteEvent): boolean {
  const rawEvent = event as Record<string, unknown>;

  const values = [
    rawEvent.title,
    rawEvent.name,
    rawEvent.eventName,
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

function getSafeImageSrc(event: WebsiteEvent): string {
  const rawEvent = event as Record<string, unknown>;

  const image =
    typeof rawEvent.image === 'string' && rawEvent.image.trim()
      ? rawEvent.image
      : typeof rawEvent.heroImage === 'string' && rawEvent.heroImage.trim()
        ? rawEvent.heroImage
        : typeof rawEvent.banner === 'string' && rawEvent.banner.trim()
          ? rawEvent.banner
          : '/assets/blogs/blog-1.webp';

  return image;
}

export default function ProjectsSection() {
  const [events, setEvents] = useState<WebsiteEvent[] | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadEvents() {
      try {
        const data = await fetchWebsiteEvents();

        if (isMounted) {
          setEvents(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        // console.error('Failed to load homepage events:', error);

        if (isMounted) {
          setEvents([]);
        }
      }
    }

    loadEvents();

    return () => {
      isMounted = false;
    };
  }, []);

  const customLeftRef = useScrollAnimation<HTMLDivElement>({
    animationClass: 'animate-fade-in-left',
    initialTransform: 'translateX(-40px)',
    threshold: 0.12,
  });

  const customRightRef = useScrollAnimation<HTMLDivElement>({
    animationClass: 'animate-fade-in-right',
    initialTransform: 'translateX(40px)',
    threshold: 0.12,
  });

  // Exclude DCCAI / DCCAI World events.
  // Display only the first two remaining events.
  const visibleEvents = events?.filter((event) => !isDccaiEvent(event)).slice(0, 2);

  if (events !== null && visibleEvents?.length === 0) {
    return null;
  }

  return (
    <section className="project-section home-events-section">
      <div className="project-container">
        <div className="project-heading">
          {/* <h2 className="project-title">
            Our Work <span>Highlights.</span>
          </h2> */}
        </div>

        <div className="project-top-bar">
          <h6 className="project-subtitle">
            <Image
              src="/assets/icon.png"
              alt="Custom Events"
              width={20}
              height={20}
              className="expertise-label-icon"
            />
            <span>EVENTS</span>
          </h6>

          <Link href="/events" className="blogs-more-btn">
            <span>More Events </span>

            <span className="blogs-more-icon">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </div>

        <div className="project-grid">
          {events === null ? (
            <div className="events-loading col-span-full flex min-h-[300px] items-center justify-center">
              <div
                className="h-12 w-12 animate-spin rounded-full border-4 border-[#f1dada] border-t-[#8e0101]"
                role="status"
                aria-label="Loading events"
              />
            </div>
          ) : (
            visibleEvents?.map((item: WebsiteEvent, index: number) => {
              const rawEvent = item as Record<string, unknown>;

              const title = String(item.title ?? rawEvent.name ?? rawEvent.eventName ?? 'Event');

              const slug = getWebsiteEventSlug(item);
              const imageSrc = getSafeImageSrc(item);

              const category =
                typeof item.category === 'string' && item.category.trim()
                  ? item.category
                  : 'Events';

              return (
                <Link key={item.id || slug} href={`/events/${slug}`}>
                  <div className="project-card" ref={index === 0 ? customLeftRef : customRightRef}>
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
            })
          )}
        </div>
      </div>
    </section>
  );
}
