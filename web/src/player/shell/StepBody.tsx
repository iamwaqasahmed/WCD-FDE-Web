import type { LessonPayload, Step } from "@/content/types";
import { CheckStepView } from "../steps/CheckStepView";
import { FormStepView } from "../steps/FormStepView";
import { HintsStepView } from "../steps/HintsStepView";
import { InterviewStepView } from "../steps/InterviewStepView";
import { KnowledgeStepView } from "../steps/KnowledgeStepView";
import { PredictStepView } from "../steps/PredictStepView";
import { ReadStepView } from "../steps/ReadStepView";
import { SolutionStepView } from "../steps/SolutionStepView";
import { SteeringStepView } from "../steps/SteeringStepView";
import { WorkStepView } from "../steps/WorkStepView";

export function StepBody({
  lesson,
  step,
  onContinue,
  onPassed,
}: {
  lesson: LessonPayload;
  step: Step;
  onContinue: () => void;
  onPassed: () => void;
}) {
  if (step.kind === "read") return <ReadStepView key={step.id} step={step} onContinue={onContinue} />;
  if (step.kind === "predict") return <PredictStepView key={step.id} lessonId={lesson.id} step={step} onContinue={onContinue} />;
  if (step.kind === "form") return <FormStepView key={step.id} lessonId={lesson.id} step={step} onContinue={onContinue} />;
  if (step.kind === "interview") return <InterviewStepView key={step.id} lessonId={lesson.id} step={step} onContinue={onContinue} />;
  if (step.kind === "work") return <WorkStepView key={step.id} lessonId={lesson.id} step={step} onContinue={onContinue} />;
  if (step.kind === "knowledge") return <KnowledgeStepView key={step.id} lessonId={lesson.id} step={step} onContinue={onContinue} />;
  if (step.kind === "hints") return <HintsStepView key={step.id} step={step} onContinue={onContinue} />;
  if (step.kind === "steering") return <SteeringStepView key={step.id} lessonId={lesson.id} step={step} onContinue={onContinue} />;
  if (step.kind === "check") return <CheckStepView key={step.id} lessonId={lesson.id} step={step} nextId={lesson.nextId} onPassed={onPassed} />;
  return <SolutionStepView key={step.id} lessonId={lesson.id} title={step.title} />;
}
