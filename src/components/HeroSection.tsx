// 'use client';

// import { useEffect, useState } from 'react';
// import Image from 'next/image';
// import { ArrowDown } from 'lucide-react';
// import { fetchWebsitePageBySlug, type WebsitePage } from '@/services/pages.service';

// const FALLBACK_HERO_IMAGE = '/assets/hero/banner1.png';
// const IMAGE_FIELD_PATTERN = /image|banner|media|photo|picture|avatar/i;

// function collectImageUrls(
//   value: unknown,
//   isImageField = false,
//   images = new Set<string>(),
//   depth = 0,
// ): Set<string> {
//   if (depth > 8 || value === null || value === undefined) {
//     return images;
//   }

//   if (typeof value === 'string') {
//     const url = value.trim();

//     if (isImageField && (/^https?:\/\//i.test(url) || url.startsWith('/'))) {
//       images.add(url);
//     }

//     return images;
//   }

//   if (Array.isArray(value)) {
//     value.forEach((item) => collectImageUrls(item, isImageField, images, depth + 1));
//     return images;
//   }

//   if (typeof value === 'object') {
//     Object.entries(value).forEach(([key, item]) => {
//       collectImageUrls(item, isImageField || IMAGE_FIELD_PATTERN.test(key), images, depth + 1);
//     });
//   }

//   return images;
// }

// function getHeroImage(page: WebsitePage): string | undefined {
//   const imageUrls = new Set<string>();

//   page.content?.blocks?.forEach((block) =>
//     collectImageUrls(block.data, IMAGE_FIELD_PATTERN.test(block.type ?? ''), imageUrls),
//   );
//   page.sections?.forEach((section) =>
//     collectImageUrls(section.data, IMAGE_FIELD_PATTERN.test(section.type ?? ''), imageUrls),
//   );

//   return imageUrls.values().next().value;
// }

// export default function HeroSection() {
//   const [heroImage, setHeroImage] = useState<string | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     let active = true;

//     async function loadHeroBanner() {
//       try {
//         const response = await fetchWebsitePageBySlug('hero-banner');

//         if (!response.success || !response.data) {
//           throw new Error(response.message || 'Unable to load the hero banner.');
//         }

//         const image = getHeroImage(response.data);

//         if (!image) {
//           throw new Error('No hero image found in the hero-banner page.');
//         }

//         if (active) {
//           setHeroImage(image);
//         }
//       } catch (cause: unknown) {
//         if (active) {
//           const message = cause instanceof Error ? cause.message : 'An unexpected error occurred.';

//           setHeroImage(FALLBACK_HERO_IMAGE);
//           setError(
//             `Unable to load the latest hero banner (${message}). Showing the default banner.`,
//           );
//         }
//       }
//     }

//     loadHeroBanner();

//     return () => {
//       active = false;
//     };
//   }, []);

//   const handleScroll = () => {
//     window.scrollBy({
//       top: window.innerHeight,
//       behavior: 'smooth',
//     });
//   };

//   return (
//     <section className="hero-section">
//       <div className={`hero-container ${isLoading ? 'hero-container-loading' : ''}`}>
//         {isLoading && (
//           <div className="hero-loader" role="status" aria-label="Loading hero banner">
//             <span className="hero-loader-spinner" aria-hidden="true" />
//           </div>
//         )}

//         {heroImage && (
//           <div className="hero-image-only">
//             <Image
//               src={heroImage}
//               alt="DCCAI event banner"
//               width={1400}
//               height={800}
//               priority
//               unoptimized
//               className="hero-image"
//               onLoad={() => setIsLoading(false)}
//               onError={() => {
//                 if (heroImage !== FALLBACK_HERO_IMAGE) {
//                   setHeroImage(FALLBACK_HERO_IMAGE);
//                   setIsLoading(true);
//                   setError('Unable to load the API banner. Showing the default banner.');
//                 } else {
//                   setIsLoading(false);
//                 }
//               }}
//             />
//           </div>
//         )}

//         {error && (
//           <p className="hero-error" role="status">
//             {error}
//           </p>
//         )}
//       </div>

//       <button onClick={handleScroll} className="scroll-btn" aria-label="Scroll Down">
//         {/* <span>Scroll Down</span> */}
//         <ArrowDown size={18} />
//       </button>

//       <div className="hero-overlay" />
//     </section>
//   );
// }

'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import { fetchWebsitePageBySlug, type WebsitePage } from '@/services/pages.service';

const FALLBACK_HERO_IMAGE = '/assets/hero/banner1.png';
const IMAGE_FIELD_PATTERN = /image|banner|media|photo|picture|avatar/i;

function collectImageUrls(
  value: unknown,
  isImageField = false,
  images = new Set<string>(),
  depth = 0,
): Set<string> {
  if (depth > 8 || value === null || value === undefined) {
    return images;
  }

  if (typeof value === 'string') {
    const url = value.trim();

    if (isImageField && (/^https?:\/\//i.test(url) || url.startsWith('/'))) {
      images.add(url);
    }

    return images;
  }

  if (Array.isArray(value)) {
    value.forEach((item) => collectImageUrls(item, isImageField, images, depth + 1));

    return images;
  }

  if (typeof value === 'object') {
    Object.entries(value).forEach(([key, item]) => {
      collectImageUrls(item, isImageField || IMAGE_FIELD_PATTERN.test(key), images, depth + 1);
    });
  }

  return images;
}

function getHeroImage(page: WebsitePage): string | undefined {
  const imageUrls = new Set<string>();

  page.content?.blocks?.forEach((block) =>
    collectImageUrls(block.data, IMAGE_FIELD_PATTERN.test(block.type ?? ''), imageUrls),
  );

  page.sections?.forEach((section) =>
    collectImageUrls(section.data, IMAGE_FIELD_PATTERN.test(section.type ?? ''), imageUrls),
  );

  return imageUrls.values().next().value;
}

export default function HeroSection() {
  const [heroImage, setHeroImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadHeroBanner() {
      try {
        const response = await fetchWebsitePageBySlug('hero-banner');

        if (!response.success || !response.data) {
          throw new Error('Unable to fetch hero banner');
        }

        const image = getHeroImage(response.data);

        if (!image) {
          throw new Error('Hero image not found');
        }

        if (active) {
          setHeroImage(image);
        }
      } catch (error) {
        // console.error('Hero banner loading failed:', error);

        if (active) {
          setHeroImage(FALLBACK_HERO_IMAGE);
        }
      }
    }

    loadHeroBanner();

    return () => {
      active = false;
    };
  }, []);

  const handleScroll = () => {
    window.scrollBy({
      top: window.innerHeight,
      behavior: 'smooth',
    });
  };

  return (
    <section className="hero-section">
      <div className={`hero-container ${isLoading ? 'hero-container-loading' : ''}`}>
        {isLoading && (
          <div className="hero-loader" role="status" aria-label="Loading hero banner">
            <span className="hero-loader-spinner" aria-hidden="true" />
          </div>
        )}

        {heroImage && (
          <div className="hero-image-only">
            <Image
              src={heroImage}
              alt="DCCAI event banner"
              width={1400}
              height={800}
              priority
              unoptimized
              className="hero-image"
              onLoad={() => setIsLoading(false)}
              onError={() => {
                if (heroImage !== FALLBACK_HERO_IMAGE) {
                  setHeroImage(FALLBACK_HERO_IMAGE);
                  setIsLoading(true);
                } else {
                  setIsLoading(false);
                }
              }}
            />
          </div>
        )}
      </div>

      <button onClick={handleScroll} className="scroll-btn" aria-label="Scroll Down">
        <ArrowDown size={18} />
      </button>

      <div className="hero-overlay" />
    </section>
  );
}
