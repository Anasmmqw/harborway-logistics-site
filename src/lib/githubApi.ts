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
export const GITHUB_UPLOAD_URL = `https://github.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/upload/${GITHUB_BRANCH}/public`;

const GITHUB_CONTENTS_URL = `https://api.github.com/repos/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/contents/${GITHUB_CONTENT_PATH}`;

export async function loadLiveSiteContent(): Promise<SiteContent> {
  // 1. Primary: GitHub raw content API on branch main (read-only)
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
