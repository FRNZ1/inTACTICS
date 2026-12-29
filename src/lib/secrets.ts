/** Passwords of accounts that only exist in this browser are stored as this value. The superadmin signs in with Google. */
export async function hashSecret(value: string): Promise<string> {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`intactics:${value}`));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('');
}
