import { cookies } from "next/headers";
import { INSTRUCTOR_COOKIE, instructorCookieOn } from "@/lib/instructor";

export async function instructorOn(): Promise<boolean> {
  return instructorCookieOn((await cookies()).get(INSTRUCTOR_COOKIE)?.value);
}
