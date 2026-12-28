/** SHA-256 of the superadmin password (prefix "intactics:"). See README for how to change it. */
const SUPERADMIN_HASH = '992c239699868aadb743e7bf2080d5b7397c9f8994662c6854fbcc1c69db726b';

export async function hashSecret(value: string): Promise<string> {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`intactics:${value}`));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('');
}

export const isSuperadminSecret = async (value: string): Promise<boolean> => (await hashSecret(value)) === SUPERADMIN_HASH;
