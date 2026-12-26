import { headers } from "next/headers";
import { auth } from "./auth";

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

export async function getRequestSession(request: Request) {
  return auth.api.getSession({ headers: request.headers });
}

export async function requireApiUser(request: Request) {
  const { getRequestLearner } = await import("./learner");
  const learner = await getRequestLearner(request);
  if (!learner) {
    return {
      user: null,
      response: Response.json({ error: "Open the course as a guest, or sign in." }, { status: 401 }),
    };
  }
  return { user: learner, response: null };
}
