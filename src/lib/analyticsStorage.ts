export interface InquiryRecord {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  createdAt: string;
}

export interface LocalAnalyticsState {
  totalVisits: number;
  totalClicks: number;
  inquiries: InquiryRecord[];
}

const STORAGE_KEYS = {
  VISITS: 'harborway_local_visits',
  CLICKS: 'harborway_local_clicks',
  INQUIRIES: 'harborway_local_inquiries',
} as const;

function safeReadNumber(key: string): number {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return 0;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function safeWriteNumber(key: string, value: number): void {
  try {
    window.localStorage.setItem(key, String(Math.max(0, Math.floor(value))));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

export function readInquiries(): InquiryRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.INQUIRIES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is InquiryRecord =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.company === 'string' &&
        typeof item.email === 'string' &&
        typeof item.phone === 'string' &&
        typeof item.service === 'string' &&
        typeof item.message === 'string' &&
        typeof item.createdAt === 'string'
    );
  } catch {
    return [];
  }
}

export function getLocalAnalyticsState(): LocalAnalyticsState {
  return {
    totalVisits: safeReadNumber(STORAGE_KEYS.VISITS),
    totalClicks: safeReadNumber(STORAGE_KEYS.CLICKS),
    inquiries: readInquiries(),
  };
}

export function incrementPageVisit(): LocalAnalyticsState {
  const nextVisits = safeReadNumber(STORAGE_KEYS.VISITS) + 1;
  safeWriteNumber(STORAGE_KEYS.VISITS, nextVisits);
  return {
    totalVisits: nextVisits,
    totalClicks: safeReadNumber(STORAGE_KEYS.CLICKS),
    inquiries: readInquiries(),
  };
}

export function incrementTotalClicks(): number {
  const nextClicks = safeReadNumber(STORAGE_KEYS.CLICKS) + 1;
  safeWriteNumber(STORAGE_KEYS.CLICKS, nextClicks);
  return nextClicks;
}

export function saveInquiry(
  payload: Omit<InquiryRecord, 'id' | 'createdAt'>
): InquiryRecord {
  const existing = readInquiries();
  const timestamp = new Date();
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const record: InquiryRecord = {
    id: `HW-${timestamp.getFullYear().toString().slice(-2)}${String(
      timestamp.getMonth() + 1
    ).padStart(2, '0')}-${randomSuffix}`,
    name: payload.name.trim(),
    company: payload.company.trim(),
    email: payload.email.trim(),
    phone: payload.phone.trim(),
    service: payload.service,
    message: payload.message.trim(),
    createdAt: timestamp.toISOString(),
  };

  const updated = [record, ...existing].slice(0, 100);
  try {
    window.localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }

  return record;
}

export function clearLocalAnalytics(): LocalAnalyticsState {
  try {
    window.localStorage.removeItem(STORAGE_KEYS.VISITS);
    window.localStorage.removeItem(STORAGE_KEYS.CLICKS);
    window.localStorage.removeItem(STORAGE_KEYS.INQUIRIES);
  } catch {
    // Ignore storage errors
  }
  return {
    totalVisits: 0,
    totalClicks: 0,
    inquiries: [],
  };
}
