import { API_ENDPOINTS } from '@/constants/api';
import {
  buildWebsiteAuthHeaders,
  clearWebsiteAuth,
  ensureWebsiteAuth,
  getApiErrorStatus,
  type WebsiteAuth,
} from '@/lib/website-auth';
import { apiFetch } from '@/services/apiFetch';

export type NominationStatus = {
  isActive: boolean;
  nominationActive: boolean;
};

export type NominationCategory = {
  id: string;
  name: string;
};

export type NominationSubcategory = {
  id: string;
  name: string;
  categoryId: string;
};

export type NominationSubmissionPayload = {
  nominatorName: string;
  nominatorCompany: string;
  nominatorCity: string;
  nominatorCountryCode: string;
  nominatorEmail: string;
  nominatorPhone: string;
  nominees: {
    categoryId: string;
    subCategoryId: string;
    contactName: string;
    companyName: string;
    contactEmail: string;
  }[];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function getResponseItems(response: unknown, resource: string): unknown[] {
  if (!isRecord(response) || response.success !== true || !Array.isArray(response.data)) {
    const message =
      isRecord(response) && typeof response.message === 'string'
        ? response.message
        : `The nomination ${resource} response was invalid.`;
    throw new Error(message);
  }

  return response.data;
}

function parseNominationStatus(response: unknown): NominationStatus {
  if (
    !isRecord(response) ||
    response.success !== true ||
    !isRecord(response.data) ||
    typeof response.data.isActive !== 'boolean' ||
    typeof response.data.nominationActive !== 'boolean'
  ) {
    const message =
      isRecord(response) && typeof response.message === 'string'
        ? response.message
        : 'The nomination status response was invalid.';
    throw new Error(message);
  }

  return {
    isActive: response.data.isActive,
    nominationActive: response.data.nominationActive,
  };
}

async function fetchNominationData<T>(
  endpoint: string,
  auth: WebsiteAuth,
  request: Pick<RequestInit, 'method' | 'body'> = { method: 'GET' },
): Promise<T> {
  return apiFetch<T>(endpoint, {
    ...request,
    requireAuth: false,
    useProxy: true,
    cache: 'no-store',
    headers: buildWebsiteAuthHeaders(auth),
  });
}

async function fetchAuthenticatedNominationData<T>(
  endpoint: string,
  request?: Pick<RequestInit, 'method' | 'body'>,
): Promise<T> {
  let auth = await ensureWebsiteAuth();

  try {
    return await fetchNominationData<T>(endpoint, auth, request);
  } catch (error: unknown) {
    if (getApiErrorStatus(error) !== 401) {
      throw error;
    }

    clearWebsiteAuth();
    auth = await ensureWebsiteAuth();
    return fetchNominationData<T>(endpoint, auth, request);
  }
}

export async function getNominationStatus(): Promise<NominationStatus> {
  return parseNominationStatus(
    await fetchAuthenticatedNominationData<unknown>(API_ENDPOINTS.WEBSITE.NOMINATIONS.STATUS),
  );
}

export async function getNominationCategories(): Promise<NominationCategory[]> {
  const items = getResponseItems(
    await fetchAuthenticatedNominationData<unknown>(API_ENDPOINTS.WEBSITE.NOMINATIONS.CATEGORIES),
    'categories',
  );

  return items.flatMap((item) => {
    if (
      !isRecord(item) ||
      typeof item.id !== 'string' ||
      typeof item.name !== 'string' ||
      typeof item.isActive !== 'boolean'
    ) {
      throw new Error('The nomination categories response contained an invalid category.');
    }

    return item.isActive ? [{ id: item.id, name: item.name }] : [];
  });
}

export async function getNominationSubcategories(): Promise<NominationSubcategory[]> {
  const items = getResponseItems(
    await fetchAuthenticatedNominationData<unknown>(
      API_ENDPOINTS.WEBSITE.NOMINATIONS.SUB_CATEGORIES,
    ),
    'subcategories',
  );

  return items.flatMap((item) => {
    if (
      !isRecord(item) ||
      typeof item.id !== 'string' ||
      typeof item.name !== 'string' ||
      typeof item.isActive !== 'boolean'
    ) {
      throw new Error('The nomination subcategories response contained an invalid subcategory.');
    }

    const categoryId =
      typeof item.categoryId === 'string'
        ? item.categoryId
        : isRecord(item.categoryId) && typeof item.categoryId.id === 'string'
          ? item.categoryId.id
          : null;

    if (!categoryId) {
      throw new Error('The nomination subcategories response is missing a category reference.');
    }

    return item.isActive ? [{ id: item.id, name: item.name, categoryId }] : [];
  });
}

export async function submitNomination(payload: NominationSubmissionPayload): Promise<void> {
  const response = await fetchAuthenticatedNominationData<unknown>(
    API_ENDPOINTS.WEBSITE.NOMINATIONS.SUBMIT,
    {
      method: 'POST',
      body: JSON.stringify(payload),
    },
  );

  if (!isRecord(response) || response.success !== true) {
    const message =
      isRecord(response) && typeof response.message === 'string'
        ? response.message
        : 'The nomination could not be submitted.';
    throw new Error(message);
  }
}
