export type Plan = 'basic' | 'pro' | 'unlimited';

export interface KeyInfo {
  plan: Plan;
  wordLimit: number;    // 0 = ilimitado (total del plan)
  requestLimit: number; // palabras máx por análisis
  label: string;
}

export const PLAN_LIMITS: Record<Plan, number> = {
  basic: 15000,
  pro: 50000,
  unlimited: 0,
};

export const PLAN_REQUEST_LIMITS: Record<Plan, number> = {
  basic: 500,
  pro: 1500,
  unlimited: 3000,
};

export const PLAN_LABELS: Record<Plan, string> = {
  basic: 'Basic',
  pro: 'Pro',
  unlimited: 'Unlimited',
};

export const PLAN_KEYS: Record<string, Plan> = {
  'BASIC-A1B2C3D4E5F6': 'basic',
  'BASIC-G7H8I9J0K1L2': 'basic',
  'BASIC-M3N4O5P6Q7R8': 'basic',
  'BASIC-S9T0U1V2W3X4': 'basic',
  'BASIC-Y5Z6A7B8C9D0': 'basic',
  'BASIC-E1F2G3H4I5J6': 'basic',
  'BASIC-K7L8M9N0O1P2': 'basic',
  'BASIC-Q3R4S5T6U7V8': 'basic',
  'BASIC-W9X0Y1Z2A3B4': 'basic',
  'BASIC-C5D6E7F8G9H0': 'basic',

  'PRO-A1B2C3D4E5F6G7': 'pro',
  'PRO-H8I9J0K1L2M3N4': 'pro',
  'PRO-O5P6Q7R8S9T0U1': 'pro',
  'PRO-V2W3X4Y5Z6A7B8': 'pro',
  'PRO-C9D0E1F2G3H4I5': 'pro',
  'PRO-J6K7L8M9N0O1P2': 'pro',
  'PRO-Q3R4S5T6U7V8W9': 'pro',
  'PRO-X0Y1Z2A3B4C5D6': 'pro',
  'PRO-E7F8G9H0I1J2K3': 'pro',
  'PRO-L4M5N6O7P8Q9R0': 'pro',

  'UNL-A1B2C3D4E5F6G7': 'unlimited',
  'UNL-H8I9J0K1L2M3N4': 'unlimited',
  'UNL-O5P6Q7R8S9T0U1': 'unlimited',
  'UNL-V2W3X4Y5Z6A7B8': 'unlimited',
  'UNL-C9D0E1F2G3H4I5': 'unlimited',
  'UNL-J6K7L8M9N0O1P2': 'unlimited',
  'UNL-Q3R4S5T6U7V8W9': 'unlimited',
  'UNL-X0Y1Z2A3B4C5D6': 'unlimited',
  'UNL-E7F8G9H0I1J2K3': 'unlimited',
  'UNL-L4M5N6O7P8Q9R0': 'unlimited',
};

export function getKeyInfo(key: string): KeyInfo | null {
  const plan = PLAN_KEYS[key.trim()];
  if (!plan) return null;
  return {
    plan,
    wordLimit: PLAN_LIMITS[plan],
    requestLimit: PLAN_REQUEST_LIMITS[plan],
    label: PLAN_LABELS[plan],
  };
}

export function isValidKey(key: string): boolean {
  return key.trim() in PLAN_KEYS;
}
