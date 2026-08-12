export const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "ldldld";

/**
 * Header sent by the admin UI on every write request.
 * The admin gate lives on the client (sessionStorage), so the API routes
 * re-verify the passphrase themselves — never trust the client gate alone.
 */
export const ADMIN_TOKEN_HEADER = "x-admin-token";

export function isAdminTokenValid(token: string | null): boolean {
  return token === ADMIN_PASSWORD;
}