'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import {
  fetchWebsitePageBySlug,
  type WebsitePage,
  type WebsitePageContentBlock,
} from '@/services/pages.service';

type Partner = {
  image?: string;
  name: string;
  designation?: string;
};

type PartnerGroup = {
  title: string;
  partners: Partner[];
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
    getString(value.original) ||
    getString(value.medium) ||
    getString(value.large) ||
    getString(value.image) ||
    getString(value.thumbnail) ||
    getString(value.media)
  );
}

function normalizePartner(value: Record<string, unknown>): Partner | null {
  const image =
    getImageUrl(value.logo) ||
    getImageUrl(value.logoUrl) ||
    getImageUrl(value.image) ||
    getImageUrl(value.imageUrl) ||
    getImageUrl(value.photo) ||
    getImageUrl(value.file) ||
    getImageUrl(value.media) ||
    getImageUrl(value.avatar);
  const name =
    getString(value.name) ||
    getString(value.companyName) ||
    getString(value.company) ||
    getString(value.author) ||
    getString(value.title) ||
    getString(value.heading) ||
    getString(value.label) ||
    getString(value.alt);
  const designation =
    getString(value.designation) || getString(value.role) || getString(value.position) || '';

  if (!image) return null;

  return {
    image,
    name: name || 'Partner',
    designation: designation || undefined,
  };
}

function collectPartners(value: unknown, seen: Set<string>, results: Partner[] = []): Partner[] {
  if (Array.isArray(value)) {
    value.forEach((item) => collectPartners(item, seen, results));
    return results;
  }

  if (!isRecord(value)) return results;

  const partner = normalizePartner(value);
  const key = partner ? `${partner.name}|${partner.designation || ''}|${partner.image || ''}` : '';
  if (partner && !seen.has(key)) {
    seen.add(key);
    results.push(partner);
  }

  Object.values(value).forEach((child) => collectPartners(child, seen, results));
  return results;
}

function formatGroupType(value: unknown): string {
  const type = getString(value);
  if (!type) return '';

  return type
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getGroupTitle(block: WebsitePageContentBlock, partners: Partner[]): string {
  if (isRecord(block.data)) {
    const title =
      getString(block.data.title) ||
      getString(block.data.heading) ||
      getString(block.data.sectionTitle) ||
      getString(block.data.label) ||
      getString(block.data.groupTitle);

    if (title && !/^testimonials?$/i.test(title)) return title;
  }

  if (/testimonials?/i.test(getString(block.type))) {
    return partners[0]?.designation || '';
  }

  return formatGroupType(block.type) || 'Partners';
}

function groupPartnersByRole(partners: Partner[], fallbackTitle: string): PartnerGroup[] {
  const groups = new Map<string, Partner[]>();

  partners.forEach((partner) => {
    const title = partner.designation || fallbackTitle || 'Partners';
    const group = groups.get(title) || [];
    group.push(partner);
    groups.set(title, group);
  });

  return Array.from(groups, ([title, groupedPartners]) => ({
    title,
    partners: groupedPartners,
  }));
}

function buildPartnerGroups(page: WebsitePage): PartnerGroup[] {
  const blocks: WebsitePageContentBlock[] = Array.isArray(page.sections)
    ? page.sections
    : Array.isArray(page.content?.blocks)
      ? page.content.blocks
      : [];

  const groups = blocks.flatMap((block): PartnerGroup[] => {
    const partners = collectPartners(block.data ?? block, new Set());
    if (!partners.length) return [];

    if (/testimonials?/i.test(getString(block.type))) {
      return groupPartnersByRole(partners, getGroupTitle(block, partners));
    }

    return [{ title: getGroupTitle(block, partners), partners }];
  });

  if (groups.length) return groups;

  const partners = collectPartners(page, new Set());
  return partners.length ? [{ title: page.title || 'Partners', partners }] : [];
}

function PartnerLogo({ name, image }: Partner) {
  if (!image) return null;
  return (
    <Image src={image} alt={name} width={250} height={145} unoptimized={image.startsWith('http')} />
  );
}

export default function PartnerArchivePage({ year }: { year: string }) {
  const [groups, setGroups] = useState<PartnerGroup[]>([]);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadPartners() {
      try {
        const response = await fetchWebsitePageBySlug(`partners-${year}`);

        if (!response.success || !response.data) {
          throw new Error(response.message || 'Unable to load partners');
        }

        if (!active) return;

        setGroups(buildPartnerGroups(response.data));
        setDescription(getString(response.data.shortDescription));
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Unable to load partners');
      } finally {
        if (active) setLoading(false);
      }
    }

    loadPartners();

    return () => {
      active = false;
    };
  }, [year]);

  if (loading) {
    return (
      <main>
        <section className="partner2026-section">
          <div className="partner2026-container flex min-h-[300px] items-center justify-center">
            <div
              className="h-12 w-12 animate-spin rounded-full border-4 border-[#f1dada] border-t-[#8e0101]"
              role="status"
              aria-label="Loading partners"
            />
          </div>
        </section>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <section className="partner2026-section">
          <div className="partner2026-container">
            <p className="text-red-600">{error}</p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="partner2026-section">
        <div className="partner2026-container">
          <div className="partner2026-heading speakers-heading">
            <h1 className="speakers-title">
              Our <span>Partners</span>
            </h1>
            {description ? <p className="speakers-description">{description}</p> : null}
          </div>

          {groups.length ? (
            groups.map((group, groupIndex) => (
              <div
                key={`${group.title}-${groupIndex}`}
                className={`partner-group${group.partners.length < 5 ? ' partner-group--few' : ''}${group.title === 'Premium Partners' ? ' partner-group--premium' : ''}`}
              >
                {group.title ? <h2 className="partner-group-title">{group.title}</h2> : null}

                <div className="partner-grid-static">
                  {group.partners.map((partner, index) => (
                    <div key={`${partner.name}-${index}`} className="partner-card">
                      <PartnerLogo name={partner.name} image={partner.image} />
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <p>No partners found.</p>
          )}
        </div>
      </section>
    </main>
  );
}
