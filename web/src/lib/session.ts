import { headers } from "next/headers";
import { auth } from "./auth";

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

export async function getRequestSession(request: Request) {
  return auth.api.getSession({ headers: request.headers });
}

export async function requireApiUser(request: Request) {
  const session = await getRequestSession(request);
  if (!session?.user) {
    return {
      user: null,
      response: Response.json({ error: "Sign in to open your course." }, { status: 401 }),
    };
  }
  return { user: session.user, response: null };
}
