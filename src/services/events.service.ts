import { API_ENDPOINTS } from '@/constants/api';
import {
  buildWebsiteAuthHeaders,
  clearWebsiteAuth,
  ensureWebsiteAuth,
  getApiErrorStatus,
  getWebsiteDomain,
  readStoredWebsiteAuth,
} from '@/lib/website-auth';
import { getImageUrl } from '@/lib/image-url';
import { apiFetch } from '@/services/apiFetch';

export type WebsiteEvent = {
  id: string;
  slug?: string;
  title?: string;
  name?: string;
  eventName?: string;
  description?: string;
  startsAt?: string;
  startDate?: string;
  image?: string;
  heroImage?: string;
  banner?: string;
  category?: string;
  [key: string]: unknown;
};

type RawEvent = Record<string, unknown>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isDraftStatus(value: unknown): boolean {
  return typeof value === 'string' && value.trim().toLowerCase().includes('draft');
}

function hasDraftResponseStatus(value: unknown): boolean {
  if (!isRecord(value)) return false;
  if (isDraftStatus(value.status)) return true;

  return isRecord(value.data) && isDraftStatus(value.data.status);
}

function isDraftWebsiteEvent(event: WebsiteEvent): boolean {
  return (
    event.isDraft === true ||
    event.isPublished === false ||
    event.published === false ||
    [event.status, event.eventStatus, event.publicationStatus].some(isDraftStatus)
  );
}

function normalizeEvent(data: RawEvent, fallbackId = ''): WebsiteEvent {
  return {
    id: String(data.id ?? data._id ?? data.eventId ?? data.uid ?? data.slug ?? fallbackId),
    title:
      typeof data.title === 'string'
        ? data.title
        : typeof data.name === 'string'
          ? data.name
          : typeof data.eventName === 'string'
            ? data.eventName
            : undefined,
    description: typeof data.description === 'string' ? data.description : undefined,
    startsAt:
      typeof data.startsAt === 'string'
        ? data.startsAt
        : typeof data.startDate === 'string'
          ? data.startDate
          : undefined,
    ...data,
    slug: typeof data.slug === 'string' ? data.slug.trim() : undefined,
    image:
      getImageUrl(data.image) ||
      getImageUrl(data.heroImage) ||
      getImageUrl(data.bannerImage) ||
      getImageUrl(data.bannerImageId) ||
      getImageUrl(data.banner) ||
      getImageUrl(data.coverImage) ||
      getImageUrl(data.thumbnail),
  };
}

export function getWebsiteEventSlug(event: WebsiteEvent): string {
  if (typeof event.slug === 'string' && event.slug.trim()) return event.slug.trim();

  const title = event.title ?? event.name ?? event.eventName ?? '';
  const generatedSlug = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return generatedSlug || 'event';
}

export function getWebsiteEventTitle(event: WebsiteEvent): string {
  const title = [event.title, event.name, event.eventName].find(
    (value) => typeof value === 'string' && value.trim(),
  );

  return typeof title === 'string' ? title.trim() : 'Event';
}

export function isDccaiEvent(event: WebsiteEvent): boolean {
  return typeof event.slug === 'string' && event.slug.toLowerCase().includes('dccai');
}

function normalizeEventsResponse(res: unknown): WebsiteEvent[] {
  if (hasDraftResponseStatus(res)) return [];

  let items: unknown = [];

  if (isRecord(res)) {
    if (isRecord(res.data) && Array.isArray(res.data.data)) {
      items = res.data.data;
    } else if (Array.isArray(res.data)) {
      items = res.data;
    } else if (Array.isArray(res.items)) {
      items = res.items;
    } else if (Array.isArray(res.results)) {
      items = res.results;
    }
  } else if (Array.isArray(res)) {
    items = res;
  }

  if (!Array.isArray(items)) return [];

  return items
    .filter((item): item is RawEvent => isRecord(item))
    .map((item) => normalizeEvent(item))
    .filter((event) => !isDraftWebsiteEvent(event));
}

export async function fetchWebsiteEvents(): Promise<WebsiteEvent[]> {
  if (typeof window === 'undefined') return [];

  const domain = getWebsiteDomain();
  let auth = readStoredWebsiteAuth();

  if (!auth?.token || !auth.websiteId) {
    try {
      auth = await ensureWebsiteAuth(domain);
    } catch {
      return [];
    }
  }

  if (!auth?.token || !auth.websiteId) return [];

  try {
    const res = await apiFetch<unknown>(`${API_ENDPOINTS.WEBSITE.EVENTS.BASE}?page=1&limit=100`, {
      method: 'GET',
      requireAuth: false,
      headers: buildWebsiteAuthHeaders(auth),
    });

    return normalizeEventsResponse(res);
  } catch (error: unknown) {
    const statusCode = getApiErrorStatus(error);

    if (statusCode === 401) {
      clearWebsiteAuth();

      try {
        const freshAuth = await ensureWebsiteAuth(domain);

        const res = await apiFetch<unknown>(
          `${API_ENDPOINTS.WEBSITE.EVENTS.BASE}?page=1&limit=100`,
          {
            method: 'GET',
            requireAuth: false,
            headers: buildWebsiteAuthHeaders(freshAuth),
          },
        );

        return normalizeEventsResponse(res);
      } catch {
        return [];
      }
    }

    return [];
  }
}

export async function fetchWebsiteEventByIdOrSlug(idOrSlug: string): Promise<WebsiteEvent | null> {
  if (typeof window === 'undefined') return null;

  const domain = getWebsiteDomain();
  let auth = readStoredWebsiteAuth();

  if (!auth?.token || !auth.websiteId) {
    try {
      auth = await ensureWebsiteAuth(domain);
    } catch {
      return null;
    }
  }

  if (!auth?.token || !auth.websiteId) return null;

  try {
    const res = await apiFetch<unknown>(API_ENDPOINTS.WEBSITE.EVENTS.BY_ID(idOrSlug), {
      method: 'GET',
      requireAuth: false,
      headers: buildWebsiteAuthHeaders(auth),
    });

    if (!isRecord(res)) return null;

    const data = isRecord(res.data) ? res.data : res;

    return normalizeEvent(data as RawEvent, idOrSlug);
  } catch (error: unknown) {
    const statusCode = getApiErrorStatus(error);

    if (statusCode === 401) {
      clearWebsiteAuth();

      try {
        const freshAuth = await ensureWebsiteAuth(domain);

        const res = await apiFetch<unknown>(API_ENDPOINTS.WEBSITE.EVENTS.BY_ID(idOrSlug), {
          method: 'GET',
          requireAuth: false,
          headers: buildWebsiteAuthHeaders(freshAuth),
        });

        if (!isRecord(res)) return null;

        const data = isRecord(res.data) ? res.data : res;

        return normalizeEvent(data as RawEvent, idOrSlug);
      } catch {
        return null;
      }
    }

    return null;
  }
}
