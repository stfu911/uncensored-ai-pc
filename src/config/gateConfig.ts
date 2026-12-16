export interface GateAccount {
  id: string;
  displayName: string;
  handle: string;
  url: string;
  avatar?: string;
  bio: string;
  verified?: boolean;
}

export const GATE_CONFIG = {
  requiredPostUrl: 'https://x.com/Forhanvv/status/2133116546377794026',
  account: {
    id: 'forhanvv',
    displayName: 'Forha',
    handle: '@Forhanvv',
    url: 'https://x.com/Forhanvv',
    avatar: './forhanvv-avatar.jpg',
    bio: 'Follow @Forhanvv on X to unlock',
    verified: true,
  } as GateAccount,
  storageKey: 'uncensored_ai_pc_unlocked_v2',
  followStorageKey: 'uncensored_ai_pc_follow_v2',
} as const;

const STATUS_URL_REGEX =
  /^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/[A-Za-z0-9_]{1,30}\/status\/(\d{5,25})(?:\/.*)?(?:\?.*)?$/i;

export function extractPostStatusId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  const match = trimmed.match(STATUS_URL_REGEX);
  return match ? match[1] : null;
}

export interface PostValidationResult {
  valid: boolean;
  reason?: string;
}

export function validatePastedPostUrl(input: string): PostValidationResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { valid: false, reason: 'Paste the X post link to continue.' };
  }

  const inputId = extractPostStatusId(trimmed);
  if (!inputId) {
    return {
      valid: false,
      reason: 'Enter a valid X post URL (e.g. https://x.com/Forhanvv/status/...).',
    };
  }

  const requiredId = extractPostStatusId(GATE_CONFIG.requiredPostUrl);
  if (requiredId && inputId !== requiredId) {
    return {
      valid: false,
      reason: 'That link does not match the required post. Click "Open Post" and copy its link.',
    };
  }

  return { valid: true };
}
