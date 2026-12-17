export type CheckSpec = {
  which: string;
  release?: string;
};

export type PersonaCard = {
  id: string;
  name: string;
  role: string;
  opening: string;
};

export type HintRung = {
  label: string;
  text: string;
};

export type PrepareAction = {
  label: string;
  args: string[];
};

export type LessonManifest = {
  id: string;
  module: number;
  lesson: number;
  title: string;
  summary: string;
  checks: CheckSpec[];
  predict: string;
  knowledge: {
    questions: [string, string];
    zones?: boolean;
  };
  hints: HintRung[];
  prepare?: PrepareAction[];
  interview?: {
    after: string;
    personas: PersonaCard[];
  };
  form?: {
    after: string;
    file: string;
    heading: string;
    fields: { key: string; label: string; help: string }[];
  };
  steering?: {
    after: string;
    module: string;
    blurb: string;
  };
};

export type ReadStep = {
  id: string;
  kind: "read";
  title: string;
  path: string;
  part?: "before" | "from";
};

export type PredictStep = {
  id: string;
  kind: "predict";
  title: string;
  prompt: string;
  file: string;
};

export type InterviewStep = {
  id: string;
  kind: "interview";
  title: string;
  personas: PersonaCard[];
};

export type FormStep = {
  id: string;
  kind: "form";
  title: string;
  file: string;
  heading: string;
  fields: { key: string; label: string; help: string }[];
};

export type WorkStep = {
  id: string;
  kind: "work";
  title: string;
  prepare: { label: string; index: number }[];
};

export type KnowledgeStep = {
  id: string;
  kind: "knowledge";
  title: string;
  questions: string[];
  zones: boolean;
};

export type HintsStep = {
  id: string;
  kind: "hints";
  title: string;
  rungs: HintRung[];
};

export type SteeringStep = {
  id: string;
  kind: "steering";
  title: string;
  blurb: string;
};

export type CheckStep = {
  id: string;
  kind: "check";
  title: string;
  checks: CheckSpec[];
};

export type SolutionStep = {
  id: string;
  kind: "solution";
  title: string;
};

export type Step =
  | ReadStep
  | PredictStep
  | InterviewStep
  | FormStep
  | WorkStep
  | KnowledgeStep
  | HintsStep
  | SteeringStep
  | CheckStep
  | SolutionStep;

export type LessonPayload = {
  id: string;
  module: number;
  lesson: number;
  title: string;
  summary: string;
  release: string;
  passed: boolean;
  locked: boolean;
  steps: Step[];
  nextId: string | null;
};

export type StepOutline = {
  id: string;
  kind: Step["kind"];
  title: string;
};

export type CatalogLesson = {
  id: string;
  module: number;
  lesson: number;
  title: string;
  summary: string;
  release: string;
  passed: boolean;
  locked: boolean;
  steps: StepOutline[];
};

export type CourseModule = {
  number: number;
  title: string;
  outcome: string;
  arc: string;
};
