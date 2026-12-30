'use client';

import Image from 'next/image';
import { FaLinkedinIn } from 'react-icons/fa6';
import { useEffect, useState } from 'react';
import { fetchWebsitePageBySlug, type WebsitePage } from '@/services/pages.service';
import styles from '../speakers.module.css';

type SpeakerProfile = {
  name: string;
  designation: string;
  company: string;
  image: string;
  feedback: string;
  linkedin: string;
};

type SpeakerGroup = {
  title: string;
  description: string;
  speakers: SpeakerProfile[];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function getString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

const LINKEDIN_URL_PATTERN = /(?:https?:\/\/)?(?:[\w-]+\.)*linkedin\.com(?:\/[^\s"'<>]*)?/gi;

function getLinkedInUrl(value: unknown): string {
  if (typeof value !== 'string' || !value.trim()) return '';

  const rawUrl = value.match(LINKEDIN_URL_PATTERN)?.[0]?.replace(/[.,;!?)}\]]+$/, '');
  if (!rawUrl) return '';

  try {
    const url = new URL(/^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`);
    const isLinkedInHost =
      url.hostname === 'linkedin.com' || url.hostname.endsWith('.linkedin.com');

    return isLinkedInHost && ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}

function getLinkedInProfileUrl(
  profile: Record<string, unknown>,
  fallbackValues: unknown[] = [],
): string {
  const socialLinks = isRecord(profile.socialLinks) ? profile.socialLinks : undefined;
  const candidates = [
    profile.linkedin,
    profile.linkedIn,
    profile.linkedinUrl,
    profile.linkedInUrl,
    profile.linkedin_url,
    typeof profile.socialLinks === 'string' ? profile.socialLinks : undefined,
    socialLinks?.linkedin,
    socialLinks?.linkedIn,
    ...fallbackValues,
  ];

  return candidates.map(getLinkedInUrl).find(Boolean) ?? '';
}

function removeLinkedInUrls(value: string): string {
  return value
    .replace(LINKEDIN_URL_PATTERN, '')
    .replace(/\b(?:linkedin|linked\s*in)\s*:?\s*/gi, '')
    .replace(/\s*[|,;]\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getImageUrl(value: unknown): string {
  if (typeof value === 'string') return value.trim();
  if (!isRecord(value)) return '';

  return (
    getString(value.url) ||
    getString(value.src) ||
    getString(value.image) ||
    getString(value.avatar) ||
    getString(value.thumbnail) ||
    getString(value.media)
  );
}

function normalizeSpeaker(value: Record<string, unknown>): SpeakerProfile | null {
  const name =
    getString(value.name) ||
    getString(value.fullName) ||
    getString(value.author) ||
    getString(value.title) ||
    getString(value.heading) ||
    getString(value.label);
  const rawDesignation =
    getString(value.designation) ||
    getString(value.role) ||
    getString(value.position) ||
    getString(value.subtitle);
  const company =
    getString(value.company) ||
    getString(value.organization) ||
    getString(value.companyName) ||
    getString(value.affiliation);
  const image = getImageUrl(
    value.avatar ?? value.image ?? value.photo ?? value.file ?? value.media,
  );
  const rawFeedback = getString(value.feedback) || getString(value.quote);
  const linkedin = getLinkedInProfileUrl(value, [rawDesignation, rawFeedback]);
  const designation = removeLinkedInUrls(rawDesignation);
  const feedback = removeLinkedInUrls(rawFeedback);

  if (!name || (!designation && !company && !image && !feedback && !linkedin)) return null;

  return { name, designation, company, image, feedback, linkedin };
}

function collectSpeakers(value: unknown, seen: Set<string>, result: SpeakerProfile[] = []) {
  if (Array.isArray(value)) {
    value.forEach((item) => collectSpeakers(item, seen, result));
    return result;
  }

  if (!isRecord(value)) return result;

  const speaker = normalizeSpeaker(value);
  if (speaker) {
    const key = `${speaker.name}|${speaker.designation}|${speaker.company}`;
    if (!seen.has(key)) {
      seen.add(key);
      result.push(speaker);
    }
  }

  Object.values(value).forEach((item) => collectSpeakers(item, seen, result));
  return result;
}

function getSpeakerProfiles(page: WebsitePage): SpeakerProfile[] {
  const sections = [
    ...(Array.isArray(page.sections) ? page.sections : []),
    ...(Array.isArray(page.content?.blocks) ? page.content.blocks : []),
  ];
  const seen = new Set<string>();
  const speakers = collectSpeakers(sections, seen);

  return speakers.length ? speakers : collectSpeakers(page, new Set<string>());
}

function SpeakerCard({ speaker }: { speaker: SpeakerProfile }) {
  const [imageFailed, setImageFailed] = useState(!speaker.image);
  const initials = speaker.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');

  return (
    <article className={styles.speakerCard}>
      <div className={styles.speakerImageWrapper}>
        {!imageFailed ? (
          <Image
            src={speaker.image}
            alt={speaker.name}
            width={420}
            height={480}
            className={styles.speakerImage}
            unoptimized
            onError={() => setImageFailed(true)}
          />
        ) : (
          <span className={styles.speakerPlaceholder} aria-hidden="true">
            {initials}
          </span>
        )}
      </div>
      <div className={styles.speakerContent}>
        <h2>{speaker.name}</h2>
        {speaker.designation ? <p className={styles.designation}>{speaker.designation}</p> : null}
        {speaker.company ? <p className={styles.company}>{speaker.company}</p> : null}
        {speaker.feedback ? <p className={styles.feedback}>{speaker.feedback}</p> : null}
        {speaker.linkedin ? (
          <a
            href={speaker.linkedin}
            className={styles.linkedinLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${speaker.name}'s LinkedIn profile in a new tab`}
          >
            <FaLinkedinIn size={18} aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  );
}

export default function SpeakerDetailClient({ slug, title }: { slug: string; title: string }) {
  const [page, setPage] = useState<WebsitePage | null>(null);
  const [speakerGroups, setSpeakerGroups] = useState<SpeakerGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadPage() {
      setLoading(true);
      setError(null);

      try {
        const year = slug.replace(/^speaker-/, '');
        const partnerSlug =
          year === '2026' ? `partner-speakers-${year}` : `partner-speaker-${year}`;
        const responses = await Promise.allSettled([
          fetchWebsitePageBySlug(slug),
          fetchWebsitePageBySlug(partnerSlug),
        ]);

        if (!active) return;

        const speakerPage =
          responses[0].status === 'fulfilled' &&
          responses[0].value.success &&
          responses[0].value.data
            ? responses[0].value.data
            : null;
        const partnerPage =
          responses[1].status === 'fulfilled' &&
          responses[1].value.success &&
          responses[1].value.data
            ? responses[1].value.data
            : null;
        const availablePages = [
          speakerPage
            ? {
                page: speakerPage,
                fallbackTitle: `Speakers ${year}`,
              }
            : null,
          partnerPage
            ? {
                page: partnerPage,
                fallbackTitle: `Partner Speakers ${year}`,
              }
            : null,
        ].filter((entry) => entry !== null);

        if (!availablePages.length) {
          const rejected = responses.find((response) => response.status === 'rejected');
          const message =
            rejected?.status === 'rejected' && rejected.reason instanceof Error
              ? rejected.reason.message
              : 'No speaker pages were found for this year.';
          throw new Error(message);
        }

        setPage(speakerPage ?? partnerPage);
        setSpeakerGroups(
          availablePages.flatMap(({ page: speakerPageData, fallbackTitle }) => {
            const speakers = getSpeakerProfiles(speakerPageData);
            const groupTitle = getString(speakerPageData.title) || fallbackTitle;
            const isGenericSpeakerTitle = /^speakers?(?:\s+\d{4})?$/i.test(groupTitle);
            const repeatsPageTitle =
              groupTitle.toLowerCase() ===
              getString(speakerPage?.title ?? partnerPage?.title).toLowerCase();

            return speakers.length
              ? [
                  {
                    title: isGenericSpeakerTitle || repeatsPageTitle ? '' : groupTitle,
                    description: getString(speakerPageData.shortDescription),
                    speakers,
                  },
                ]
              : [];
          }),
        );
      } catch (loadError: unknown) {
        if (!active) return;
        setError(
          loadError instanceof Error ? loadError.message : 'Unable to load speaker profiles.',
        );
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadPage();

    return () => {
      active = false;
    };
  }, [slug]);

  const description = getString(page?.shortDescription);

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <p className={styles.kicker}>Speakers</p>
        <h1>{page?.title || title}</h1>
        {description ? <p className={styles.summary}>{description}</p> : null}
      </header>

      {loading ? (
        <div className="flex min-h-[128px] items-center justify-center">
          <div
            className="h-12 w-12 animate-spin rounded-full border-4 border-[#f1dada] border-t-[#8e0101]"
            role="status"
            aria-label="Loading speakers"
          />
        </div>
      ) : error ? (
        <p className={styles.status} role="alert">
          {error}
        </p>
      ) : speakerGroups.length ? (
        <div className={styles.speakerGroups}>
          {speakerGroups.map((group, groupIndex) => (
            <section
              className={styles.speakerGroup}
              key={`${group.title || 'speakers'}-${groupIndex}`}
            >
              {group.title || group.description ? (
                <header className={styles.speakerGroupHeading}>
                  {group.title ? <h2>{group.title}</h2> : null}
                  {group.description ? <p>{group.description}</p> : null}
                </header>
              ) : null}
              <div className={styles.speakerGrid}>
                {group.speakers.map((speaker, index) => (
                  <SpeakerCard key={`${speaker.name}-${index}`} speaker={speaker} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <p className={styles.status}>No speakers are available for this year.</p>
      )}
    </main>
  );
}
