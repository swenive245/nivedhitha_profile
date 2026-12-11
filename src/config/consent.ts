export const CONSENT_STORAGE_KEY = 'ndg_cookie_consent';
export type ConsentChoice = 'accepted' | 'declined' | null;

export function getStoredConsent(): ConsentChoice {
  try {
    const val = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'accepted' || val === 'declined') return val;
    return null;
  } catch {
    return null;
  }
}
