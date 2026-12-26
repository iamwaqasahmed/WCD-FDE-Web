export const GUEST_COOKIE = "fde-guest";

const GUEST_ID = /^guest_[a-zA-Z0-9]{16,64}$/;

export function isGuestId(value: string | null | undefined): value is string {
  return Boolean(value && GUEST_ID.test(value));
}

export function newGuestId(): string {
  return `guest_${crypto.randomUUID().replace(/-/g, "")}`;
}

export function guestCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 365,
  };
}

export function readGuestId(cookieHeader: string | null): string | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(";")) {
    const [name, ...rest] = part.trim().split("=");
    if (name !== GUEST_COOKIE) continue;
    const value = decodeURIComponent(rest.join("="));
    return isGuestId(value) ? value : null;
  }
  return null;
}
