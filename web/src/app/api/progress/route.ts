import { requireApiUser } from "@/lib/session";
import { findLesson } from "@/content/lessons";
import { assembleSteps } from "@/content/assemble";
import { completeStep, focusStep, importProgress, readProgress, type CourseProgress } from "@/server/progress-store";
import { passedIds } from "@/server/pass-store";
import { isLessonId, isStepId } from "@/server/ids";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function knownStep(userId: string, lessonId: string, stepId: string): Promise<boolean> {
  const lesson = findLesson(lessonId);
  if (!lesson) return false;
  const passed = (await passedIds(userId)).has(lessonId);
  return assembleSteps(lesson, passed).some((step) => step.id === stepId);
}

export async function GET(request: Request) {
  const gate = await requireApiUser(request);
  if (!gate.user) return Response.json({ lastLessonId: null, lessons: {} });
  return Response.json(await readProgress(gate.user.id));
}

export async function POST(request: Request) {
  const gate = await requireApiUser(request);
  if (!gate.user) return gate.response;
  const body = (await request.json().catch(() => null)) as {
    action?: string;
    lessonId?: string;
    stepId?: string;
    nextId?: string | null;
    progress?: CourseProgress;
  } | null;
  if (!body?.action) return Response.json({ error: "Missing action." }, { status: 400 });

  if (body.action === "import" && body.progress) {
    return Response.json(await importProgress(gate.user.id, body.progress));
  }

  if (!body.lessonId || !body.stepId || !isLessonId(body.lessonId) || !isStepId(body.stepId)) {
    return Response.json({ error: "Unknown step." }, { status: 400 });
  }
  if (!(await knownStep(gate.user.id, body.lessonId, body.stepId))) {
    return Response.json({ error: "Unknown step." }, { status: 400 });
  }
  if (body.nextId && (!(isStepId(body.nextId) && (await knownStep(gate.user.id, body.lessonId, body.nextId))))) {
    return Response.json({ error: "Unknown step." }, { status: 400 });
  }

  const result =
    body.action === "complete"
      ? await completeStep(gate.user.id, body.lessonId, body.stepId, body.nextId ?? null)
      : body.action === "focus"
        ? await focusStep(gate.user.id, body.lessonId, body.stepId)
        : { error: "Unknown action." };
  if ("error" in result) return Response.json({ error: result.error }, { status: 400 });
  return Response.json(result);
}
