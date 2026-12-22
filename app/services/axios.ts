import axios from 'axios';

const getCsrfToken = (): string | null => {
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith('csrf_token='));
  return match ? match.split('=')[1] : null;
};

axios.interceptors.response.use(function (response) {
  const contentType = response.headers['content-type'];
  if (
    typeof contentType === 'string' &&
    contentType.includes('application/json')
  ) {
    if (
      response.data?.setupRequired === true &&
      window.location.pathname !== '/setup'
    ) {
      window.location.href = '/setup';
    }
  }
  return response;
});

const createURL = (path: string, params?: Record<string, any>): string => {
  if (!path) return path;
  if (path?.startsWith('http')) return new URL(path).toString();

  if (import.meta.env.PROD) {
    if (!params) return path;

    const searchParams = new URLSearchParams(params).toString();

    return `${path}?${searchParams}`;
  }

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:2308';

  if (!params) return `${apiUrl}${path}`;

  const searchParams = new URLSearchParams(params).toString();
  return `${apiUrl}${path}?${searchParams}`;
};

const createGetRequest = async (
  path: string,
  params: Record<string, any> = {},
  headers: Partial<Record<string, string>> = {}
) => {
  const urlParams = new URLSearchParams(window.location.search);
  const currentParams = Object.fromEntries(urlParams.entries());
  const mergedParams = { ...currentParams, ...params };

  return axios({
    method: 'GET',
    url: createURL(path),
    params: mergedParams,
    headers,
    withCredentials: true,
    timeout: 5000,
    signal: AbortSignal.timeout(5000),
  });
};

const createPostRequest = async (
  path: string,
  data: Partial<Record<string, any>> = {},
  headers: Partial<Record<string, string>> = {},
  params: Partial<Record<string, string>> = {}
) => {
  const urlParams = new URLSearchParams(window.location.search);
  const currentParams = Object.fromEntries(urlParams.entries());
  const mergedParams = { ...currentParams, ...params };

  const csrfToken = getCsrfToken();

  return axios({
    method: 'POST',
    url: createURL(path),
    params: mergedParams,
    data,
    headers: {
      ...headers,
      ...(csrfToken ? { 'x-csrf-token': csrfToken } : {}),
    },
    withCredentials: true,
    timeout: 5000,
    signal: AbortSignal.timeout(5000),
  });
};

const createPutRequest = async (
  path: string,
  data: Partial<Record<string, any>> = {},
  headers: Partial<Record<string, string>> = {},
  params: Partial<Record<string, string>> = {}
) => {
  const urlParams = new URLSearchParams(window.location.search);
  const currentParams = Object.fromEntries(urlParams.entries());
  const mergedParams = { ...currentParams, ...params };

  const csrfToken = getCsrfToken();

  return axios({
    method: 'PUT',
    url: createURL(path),
    params: mergedParams,
    data,
    headers: {
      ...headers,
      ...(csrfToken ? { 'x-csrf-token': csrfToken } : {}),
    },
    withCredentials: true,
    timeout: 5000,
    signal: AbortSignal.timeout(5000),
  });
};

export { createGetRequest, createPostRequest, createPutRequest };
