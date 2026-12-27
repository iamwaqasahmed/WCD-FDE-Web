export const INSTRUCTOR_COOKIE = "fde-instructor";

export function instructorCookieOn(value: string | null | undefined): boolean {
  return value === "1";
}

export function readInstructorCookie(): boolean {
  if (typeof document === "undefined") return false;
  return document.cookie.split(";").some((part) => part.trim() === `${INSTRUCTOR_COOKIE}=1`);
}

export function writeInstructorCookie(on: boolean): void {
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  if (on) {
    document.cookie = `${INSTRUCTOR_COOKIE}=1; path=/; max-age=31536000; samesite=lax${secure}`;
    return;
  }
  document.cookie = `${INSTRUCTOR_COOKIE}=; path=/; max-age=0; samesite=lax${secure}`;
}
