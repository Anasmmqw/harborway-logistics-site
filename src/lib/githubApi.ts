import {
  cloneSiteContent,
  DEFAULT_SITE_CONTENT,
  normalizeSiteContent,
  type SiteContent,
} from './siteContent';

export const GITHUB_REPO_OWNER = 'Anasmmqw';
export const GITHUB_REPO_NAME = 'harborway-logistics-site';
export const GITHUB_BRANCH = 'main';
export const GITHUB_CONTENT_PATH = 'public/content.json';

const GITHUB_CONTENTS_URL = `https://api.github.com/repos/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/contents/${GITHUB_CONTENT_PATH}`;
const TOKEN_STORAGE_KEY = 'harborway_github_pat_v1';

export function getStoredGitHubToken(): string {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

export function setStoredGitHubToken(token: string): void {
  try {
    const trimmed = token.trim();
    if (trimmed) {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, trimmed);
    } else {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function clearStoredGitHubToken(): void {
  try {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export async function loadLiveSiteContent(): Promise<SiteContent> {
  // 1. Primary: GitHub raw content API on branch main
  try {
    const apiRes = await fetch(`${GITHUB_CONTENTS_URL}?ref=${GITHUB_BRANCH}`, {
      headers: {
        Accept: 'application/vnd.github.raw+json',
      },
      cache: 'no-store',
    });
    if (apiRes.ok) {
      const parsed = await apiRes.json();
      return normalizeSiteContent(parsed);
    }
  } catch {
    // Fall through to local ./content.json
  }

  // 2. Fallback: ./content.json relative to site root
  try {
    const localRes = await fetch('./content.json', {cache: 'no-store'});
    if (localRes.ok) {
      const parsed = await localRes.json();
      return normalizeSiteContent(parsed);
    }
  } catch {
    // Fall through to bundled defaults
  }

  // 3. Fallback: bundled defaults
  return cloneSiteContent(DEFAULT_SITE_CONTENT);
}

export interface TokenValidationResult {
  valid: boolean;
  message: string;
}

export async function validateGitHubToken(token: string): Promise<TokenValidationResult> {
  const trimmed = token.trim();
  if (!trimmed) {
    return {valid: false, message: 'Please enter a GitHub Personal Access Token.'};
  }

  try {
    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}`,
      {
        headers: {
          Authorization: `Bearer ${trimmed}`,
          Accept: 'application/vnd.github+json',
          'X-GitHub-Api-Version': '2022-11-28',
        },
        cache: 'no-store',
      }
    );

    if (res.status === 401) {
      return {
        valid: false,
        message: 'Invalid or expired token. GitHub rejected authentication (401).',
      };
    }

    if (res.status === 403 || res.status === 404) {
      return {
        valid: false,
        message: `Access denied or repository not found (${res.status}). Confirm the token is scoped to ${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME} with Contents: Read and write.`,
      };
    }

    if (!res.ok) {
      return {
        valid: false,
        message: `GitHub returned an unexpected status (${res.status}). Please try again.`,
      };
    }

    const repoData = (await res.json()) as {
      permissions?: {push?: boolean; admin?: boolean; maintain?: boolean};
    };

    if (repoData.permissions && repoData.permissions.push === false) {
      return {
        valid: false,
        message: `This token has read-only access. Set Repository permissions -> Contents to "Read and write" for ${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}.`,
      };
    }

    return {
      valid: true,
      message: `Connected to ${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}.`,
    };
  } catch {
    return {
      valid: false,
      message: 'Network error while contacting GitHub API. Check your internet connection.',
    };
  }
}

function encodeUtf8ToBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

async function fetchCurrentFileSha(token: string): Promise<{sha?: string; error?: string}> {
  const res = await fetch(`${GITHUB_CONTENTS_URL}?ref=${GITHUB_BRANCH}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    },
    cache: 'no-store',
  });

  if (res.status === 404) {
    // File does not exist yet in repository; PUT without sha creates it
    return {sha: undefined};
  }

  if (res.status === 401) {
    return {error: 'Invalid or expired token (401). Please sign in again.'};
  }

  if (res.status === 403) {
    return {
      error: 'Permission denied (403). Token must allow Contents: Read and write.',
    };
  }

  if (!res.ok) {
    return {error: `Could not read existing public/content.json metadata (${res.status}).`};
  }

  const data = (await res.json()) as {sha?: string};
  return {sha: data.sha};
}

export interface PublishResult {
  ok: boolean;
  status?: number;
  isConflict?: boolean;
  message: string;
}

export async function publishSiteContentToGitHub(
  token: string,
  content: SiteContent,
  autoRetryOnConflict = true
): Promise<PublishResult> {
  const trimmed = token.trim();
  if (!trimmed) {
    return {ok: false, message: 'No GitHub token provided. Please authenticate first.'};
  }

  const validation = await validateGitHubToken(trimmed);
  if (!validation.valid) {
    return {ok: false, message: validation.message};
  }

  try {
    const attemptPut = async (): Promise<Response> => {
      const shaLookup = await fetchCurrentFileSha(trimmed);
      if (shaLookup.error) {
        throw new Error(shaLookup.error);
      }

      const jsonBody = JSON.stringify(content, null, 2);
      const base64Content = encodeUtf8ToBase64(jsonBody);

      return fetch(GITHUB_CONTENTS_URL, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${trimmed}`,
          Accept: 'application/vnd.github+json',
          'Content-Type': 'application/json',
          'X-GitHub-Api-Version': '2022-11-28',
        },
        body: JSON.stringify({
          message: 'Update site content from dashboard',
          content: base64Content,
          branch: GITHUB_BRANCH,
          ...(shaLookup.sha ? {sha: shaLookup.sha} : {}),
        }),
      });
    };

    let putRes = await attemptPut();

    // Retry once automatically on 409 conflict / sha mismatch
    if ((putRes.status === 409 || putRes.status === 422) && autoRetryOnConflict) {
      putRes = await attemptPut();
    }

    if (putRes.status === 401) {
      return {
        ok: false,
        status: 401,
        message: 'Invalid or expired GitHub token (401). Please re-enter a valid token.',
      };
    }

    if (putRes.status === 403 || putRes.status === 404) {
      return {
        ok: false,
        status: putRes.status,
        message: `Missing write permission (${putRes.status}). Verify the token has Contents: Read and write on ${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}.`,
      };
    }

    if (putRes.status === 409 || putRes.status === 422) {
      return {
        ok: false,
        status: putRes.status,
        isConflict: true,
        message:
          'Commit conflict (SHA mismatch): another commit updated public/content.json at the same time. Click "Retry Publish" to fetch the latest SHA and publish again.',
      };
    }

    if (!putRes.ok) {
      const errText = await putRes.text().catch(() => '');
      return {
        ok: false,
        status: putRes.status,
        message: `GitHub API error (${putRes.status}): ${errText || 'Unable to commit changes.'}`,
      };
    }

    return {
      ok: true,
      status: putRes.status,
      message: 'Published! Live for all visitors within about 1 to 2 minutes.',
    };
  } catch (err) {
    if (err instanceof Error && err.message) {
      return {ok: false, message: err.message};
    }
    return {
      ok: false,
      message: 'Network error while publishing to GitHub. Check your connection and try again.',
    };
  }
}

export function resizeLogoImageToDataUri(file: File, maxDimension = 400): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file (PNG, JPG, WebP, or SVG).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Could not decode the uploaded image.'));
      img.onload = () => {
        const {width, height} = img;
        if (!width || !height) {
          reject(new Error('Image has invalid dimensions.'));
          return;
        }

        const scale = Math.min(1, maxDimension / Math.max(width, height));
        const targetW = Math.max(1, Math.round(width * scale));
        const targetH = Math.max(1, Math.round(height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable in this browser.'));
          return;
        }

        ctx.drawImage(img, 0, 0, targetW, targetH);

        // Preserve transparency for PNG/WebP/SVG, otherwise export compact JPEG
        const preserveAlpha =
          file.type === 'image/png' || file.type === 'image/webp' || file.type === 'image/svg+xml';
        const dataUri = preserveAlpha
          ? canvas.toDataURL('image/png')
          : canvas.toDataURL('image/jpeg', 0.88);
        resolve(dataUri);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
