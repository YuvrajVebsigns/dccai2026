'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { FaLinkedinIn } from 'react-icons/fa6';
import type { WebsitePage } from '@/services/pages.service';
import { fetchWebsitePageBySlug } from '@/services/pages.service';
import styles from './jury.module.css';

type JuryMember = {
  author: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
  linkedin: string;
};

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
    getString(value.src) ||
    getString(value.image) ||
    getString(value.avatar) ||
    getString(value.thumbnail) ||
    getString(value.media)
  );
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

function removeLinkedInUrls(value: string): string {
  return value
    .replace(LINKEDIN_URL_PATTERN, '')
    .replace(/\b(?:linkedin|linked\s*in)\s*:?\s*/gi, '')
    .replace(/\s*[|,;]\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getMember(value: unknown): JuryMember | null {
  if (!isRecord(value)) return null;

  const author =
    getString(value.author) ||
    getString(value.name) ||
    getString(value.fullName) ||
    getString(value.title) ||
    getString(value.heading) ||
    getString(value.label);
  const rawRole =
    getString(value.role) ||
    getString(value.designation) ||
    getString(value.position) ||
    getString(value.subtitle);
  const rawCompany =
    getString(value.company) ||
    getString(value.organization) ||
    getString(value.companyName) ||
    getString(value.affiliation);
  const rawQuote =
    getString(value.feedback) ||
    getString(value.quote) ||
    getString(value.description) ||
    getString(value.message);
  const socialLinks = isRecord(value.socialLinks) ? value.socialLinks : undefined;
  const linkedin =
    [
      value.linkedin,
      value.linkedIn,
      value.linkedinUrl,
      value.linkedInUrl,
      value.linkedin_url,
      socialLinks?.linkedin,
      socialLinks?.linkedIn,
      rawRole,
      rawCompany,
      rawQuote,
    ]
      .map(getLinkedInUrl)
      .find(Boolean) ?? '';
  const avatar = getImageUrl(value.avatar) || getImageUrl(value.image) || getImageUrl(value.photo);

  if (!author && !rawRole && !rawCompany && !rawQuote && !avatar && !linkedin) return null;

  return {
    author: author || 'Jury Member',
    role: removeLinkedInUrls(rawRole),
    company: removeLinkedInUrls(rawCompany),
    quote: removeLinkedInUrls(rawQuote),
    avatar,
    linkedin,
  };
}

function getJuryMembers(page: WebsitePage): JuryMember[] {
  const sources = [
    ...(Array.isArray(page.sections) ? page.sections : []),
    ...(Array.isArray(page.content?.blocks) ? page.content.blocks : []),
  ];
  const groups = sources.flatMap((source) => {
    if (!isRecord(source)) return [];

    const data = isRecord(source.data) ? source.data : undefined;
    const sectionType = getString(source.type);
    const values = [data?.testimonials, source.testimonials];
    const testimonials = values.find(Array.isArray);

    if (/testimonial/i.test(sectionType) && Array.isArray(testimonials)) {
      return testimonials;
    }

    return Array.isArray(testimonials) ? testimonials : [];
  });
  const entries = groups.length ? groups : sources;
  const seen = new Set<string>();

  return entries.map(getMember).filter((member): member is JuryMember => {
    if (!member) return false;
    const key = `${member.author}|${member.role}|${member.company}|${member.quote}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function JuryMemberImage({ src, alt }: { src?: string; alt: string }) {
  const fallbackImage = '/assets/team/Anoop-Mathur.png';
  const [imageSrc, setImageSrc] = useState(src || fallbackImage);

  useEffect(() => {
    setImageSrc(src || fallbackImage);
  }, [src]);

  return (
    <Image
      src={imageSrc}
      alt={alt}
      width={420}
      height={480}
      className="jury-image"
      unoptimized={imageSrc.startsWith('http')}
      priority
      sizes="(max-width:600px)100vw,(max-width:1024px)50vw,33vw"
      onError={() => {
        if (imageSrc !== fallbackImage) {
          setImageSrc(fallbackImage);
        }
      }}
    />
  );
}

function JuryCard({ member, index }: { member: JuryMember; index: number }) {
  return (
    <article className="jury-card">
      <div className="jury-card-number">{String(index + 1).padStart(2, '0')}</div>
      <div className="jury-image-wrapper">
        <JuryMemberImage src={member.avatar} alt={member.author} />
      </div>
      <div className="jury-card-content">
        <div className={styles.nameHeading}>
          <h2>{member.author}</h2>
          {member.linkedin ? (
            <a
              href={member.linkedin}
              className={styles.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${member.author}'s LinkedIn profile in a new tab`}
            >
              <FaLinkedinIn size={16} aria-hidden="true" />
            </a>
          ) : null}
        </div>
        {member.role ? <p className="jury-designation">{member.role}</p> : null}
        {member.quote ? <blockquote className="jury-feedback">{member.quote}</blockquote> : null}
        {member.company ? <p className="jury-company">{member.company}</p> : null}
        <div className="jury-card-line" />
      </div>
    </article>
  );
}

export default function JuryDetailClient({ slug }: { slug: string }) {
  const [page, setPage] = useState<WebsitePage | null>(null);
  const [members, setMembers] = useState<JuryMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadJuryPage() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetchWebsitePageBySlug(slug);
        if (!response.success || !response.data) {
          throw new Error(response.message || 'Unable to load jury members.');
        }

        if (!active) return;
        setPage(response.data);
        setMembers(getJuryMembers(response.data));
      } catch (loadError: unknown) {
        if (!active) return;
        setError(loadError instanceof Error ? loadError.message : 'Unable to load jury members.');
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadJuryPage();

    return () => {
      active = false;
    };
  }, [slug]);

  const year = slug.slice(-4);

  return (
    <main className="jury-page">
      <section className="jury-section">
        <div className="jury-container">
          <header className="jury-heading speakers-heading">
            <p className="speakers-label">Jury Profile</p>
            <h1 className="speakers-title">{page?.title || `Jury ${year}`}</h1>
            {page?.shortDescription ? (
              <p className="speakers-description">{page.shortDescription}</p>
            ) : null}
          </header>

          {loading ? (
            <div className={styles.status} role="status" aria-label="Loading jury members">
              <span aria-hidden="true" />
              <span className="sr-only">Loading jury members...</span>
            </div>
          ) : error ? (
            <p className="jury-message error" role="alert">
              {error}
            </p>
          ) : members.length ? (
            <div className="jury-grid">
              {members.map((member, index) => (
                <JuryCard key={`${member.author}-${index}`} member={member} index={index} />
              ))}
            </div>
          ) : (
            <p className="jury-message">No jury members available.</p>
          )}
        </div>
      </section>
    </main>
  );
}
