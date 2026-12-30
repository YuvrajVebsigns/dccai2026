'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { fetchWebsitePageBySlug, type WebsitePage } from '@/services/pages.services';
import styles from './winners.module.css';

type WinnerProfile = {
  name: string;
  role: string;
  quote: string;
  image: string;
};

type WinnerSection = {
  title: string;
  profiles: WinnerProfile[];
};

const itemKeys = [
  'testimonials',
  'items',
  'members',
  'winners',
  'entries',
  'rows',
  'blocks',
  'values',
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function getString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function getImageUrl(value: unknown): string {
  if (typeof value === 'string') return value.trim();
  if (!isRecord(value)) return '';

  return (
    getString(value.url) ||
    getString(value.original) ||
    getString(value.medium) ||
    getString(value.small) ||
    getString(value.thumbnail)
  );
}

function getWinnerProfile(value: unknown): WinnerProfile | null {
  if (!isRecord(value)) return null;

  const name =
    getString(value.author) ||
    getString(value.name) ||
    getString(value.fullName) ||
    getString(value.title);

  if (!name) return null;

  return {
    name,
    role:
      getString(value.role) ||
      getString(value.designation) ||
      getString(value.position) ||
      getString(value.company) ||
      getString(value.subtitle),
    quote:
      getString(value.quote) ||
      getString(value.description) ||
      getString(value.message) ||
      getString(value.content),
    image:
      getImageUrl(value.avatar) ||
      getImageUrl(value.image) ||
      getImageUrl(value.photo) ||
      getImageUrl(value.profileImage),
  };
}

function getSectionItems(section: unknown): unknown[] {
  if (!isRecord(section)) return Array.isArray(section) ? section : [];

  const data = isRecord(section.data) ? section.data : undefined;

  for (const source of [data, section]) {
    if (!source) continue;

    for (const key of itemKeys) {
      const items = source[key];
      if (Array.isArray(items)) return items;
    }
  }

  return getWinnerProfile(data ?? section) ? [data ?? section] : [];
}

function getSectionTitle(section: unknown, fallback: string): string {
  if (!isRecord(section)) return fallback;

  const data = isRecord(section.data) ? section.data : undefined;
  const title = getString(data?.sectionTitle) || getString(data?.title) || getString(section.title);

  if (title) return /^testimonials?$/i.test(title) ? '' : title;

  const type = getString(section.type);
  return /^testimonials?$/i.test(type) ? '' : type || fallback;
}

function extractWinnerSections(page: WebsitePage): WinnerSection[] {
  const sources = [
    Array.isArray(page.sections) ? page.sections : [],
    Array.isArray(page.content?.blocks) ? page.content.blocks : [],
  ];

  for (const source of sources) {
    const sections = source
      .map((section) => ({
        title: getSectionTitle(section, page.title || 'Winner Profiles'),
        profiles: getSectionItems(section)
          .map(getWinnerProfile)
          .filter((profile): profile is WinnerProfile => profile !== null),
      }))
      .filter((section) => section.profiles.length > 0);

    if (sections.length > 0) return sections;
  }

  return [];
}

function WinnerCard({ profile }: { profile: WinnerProfile }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className={styles.profileCard}>
      <div className={styles.profileMedia}>
        {profile.image && !imageFailed ? (
          <Image
            src={profile.image}
            alt={profile.name}
            width={600}
            height={400}
            className={styles.profileImage}
            unoptimized
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className={styles.profilePlaceholder} aria-hidden="true">
            {profile.name
              .split(/\s+/)
              .slice(0, 2)
              .map((part) => part.charAt(0).toUpperCase())
              .join('')}
          </div>
        )}
      </div>

      <div className={styles.profileBody}>
        <h3>{profile.name}</h3>
        {profile.role ? <p className={styles.profileRole}>{profile.role}</p> : null}
        {profile.quote ? <p className={styles.profileQuote}>{profile.quote}</p> : null}
      </div>
    </article>
  );
}

export default function WinnerDetailClient({ slug }: { slug: string }) {
  const [page, setPage] = useState<WebsitePage | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCurrent = true;

    async function loadPage() {
      setIsLoading(true);
      setError(null);

      try {
        const result = await fetchWebsitePageBySlug(slug);
        if (!isCurrent) return;

        if (!result) {
          setError('Winner information is currently unavailable.');
          return;
        }

        setPage(result);
      } catch (loadError: unknown) {
        if (!isCurrent) return;
        setError(
          loadError instanceof Error ? loadError.message : 'Unable to load winner information.',
        );
      } finally {
        if (isCurrent) setIsLoading(false);
      }
    }

    void loadPage();

    return () => {
      isCurrent = false;
    };
  }, [slug]);

  const sections = page ? extractWinnerSections(page) : [];
  const summary = getString(page?.shortDescription);

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.kicker}>Winners Profile</p>
        <h1>{page?.title || 'LeaderNext Winners'}</h1>
        {summary ? <p className={styles.summary}>{summary}</p> : null}
      </section>

      {isLoading ? (
        <p className={styles.status} role="status">
          Loading winners...
        </p>
      ) : error ? (
        <p className={styles.status} role="alert">
          {error}
        </p>
      ) : sections.length > 0 ? (
        sections.map((section, sectionIndex) => (
          <section className={styles.section} key={`${section.title}-${sectionIndex}`}>
            {section.title ? (
              <div className={styles.sectionHeader}>
                <h2>{section.title}</h2>
              </div>
            ) : null}
            <div className={styles.grid}>
              {section.profiles.map((profile, index) => (
                <WinnerCard key={`${profile.name}-${index}`} profile={profile} />
              ))}
            </div>
          </section>
        ))
      ) : (
        <p className={styles.status}>No winner profiles are available yet.</p>
      )}
    </main>
  );
}
