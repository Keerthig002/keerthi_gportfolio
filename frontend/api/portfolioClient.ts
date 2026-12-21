import type {
  ApiErrorResponse,
  ContactRequest,
  ContactResponse,
  PortfolioPayload,
  ProjectItem,
  SkillGroup,
} from '../../shared/portfolio.ts';

const API_BASE = '/api';

async function parseJson<T>(response: Response): Promise<T> {
  const data = (await response.json()) as T;
  return data;
}

export async function fetchPortfolio(signal?: AbortSignal): Promise<PortfolioPayload> {
  const res = await fetch(`${API_BASE}/portfolio`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!res.ok) {
    throw new Error(`Failed to load portfolio (${res.status})`);
  }

  return parseJson<PortfolioPayload>(res);
}

export async function fetchProjects(
  params?: { category?: string; q?: string },
  signal?: AbortSignal
): Promise<ProjectItem[]> {
  const search = new URLSearchParams();
  if (params?.category) search.set('category', params.category);
  if (params?.q) search.set('q', params.q);
  const query = search.toString();

  const res = await fetch(`${API_BASE}/projects${query ? `?${query}` : ''}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!res.ok) {
    throw new Error(`Failed to load projects (${res.status})`);
  }

  const body = await parseJson<{ ok: true; projects: ProjectItem[] }>(res);
  return body.projects;
}

export async function fetchSkills(group?: string, signal?: AbortSignal): Promise<SkillGroup[]> {
  const query = group ? `?group=${encodeURIComponent(group)}` : '';
  const res = await fetch(`${API_BASE}/skills${query}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!res.ok) {
    throw new Error(`Failed to load skills (${res.status})`);
  }

  const body = await parseJson<{ ok: true; skillGroups: SkillGroup[] }>(res);
  return body.skillGroups;
}

export async function submitContactInquiry(
  payload: ContactRequest
): Promise<ContactResponse | ApiErrorResponse> {
  const res = await fetch(`${API_BASE}/contact`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  return parseJson<ContactResponse | ApiErrorResponse>(res);
}
