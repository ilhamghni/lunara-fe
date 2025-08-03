/**
 * Ambil access token dari cookie (client-side only).
 * Return: string | null
 */
export function getAccessToken(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith("auth-token="));
  if (!match) return null;
  const token = match.split("=")[1];
  if (!token || token === "undefined" || token === "null") return null;
  return token;
}

/**
 * Hapus access token dari cookie.
 */
export function removeAccessToken() {
  if (typeof document === "undefined") return;
  document.cookie =
    "auth-token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;";
}

/**
 * Set access token ke cookie (opsional: atur expired).
 */
export function setAccessToken(token: string, maxAgeSeconds = 86400) {
  if (typeof document === "undefined") return;
  document.cookie = `auth-token=${token}; Path=/; Secure; SameSite=Strict; Max-Age=${maxAgeSeconds}`;
}

/**
 * Cek apakah token valid (format JWT dan belum expired).
 */
export function isTokenValid(token: string | null): boolean {
  if (!token) return false;
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return false;
    const payload = JSON.parse(atob(parts[1]));
    const now = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < now) return false;
    return true;
  } catch {
    return false;
  }
}
