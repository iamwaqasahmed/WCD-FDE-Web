"use client";

import { useEffect, useState } from "react";
import type { CatalogLesson, CourseModule } from "@/content/types";
import { lastTouchedLesson, startedLessons } from "@/player/local-progress";

export type Catalog = { modules: CourseModule[]; lessons: CatalogLesson[] };

export function useCourseCatalog() {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [resume, setResume] = useState<string | null>(null);
  const [started, setStarted] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/catalog")
      .then((response) => response.json())
      .then((data: Catalog) => setCatalog(data))
      .catch(() => setCatalog({ modules: [], lessons: [] }));
    setResume(lastTouchedLesson());
    setStarted(startedLessons());
  }, []);

  const lessons = catalog?.lessons ?? [];
  const passed = lessons.filter((lesson) => lesson.passed).length;
  const open = lessons.find((lesson) => !lesson.locked && !lesson.passed) ?? lessons[0];
  const continueId = lessons.some((lesson) => lesson.id === resume && !lesson.locked) ? resume : (open?.id ?? null);
  const continueLesson = lessons.find((lesson) => lesson.id === continueId) ?? null;
  const begun = Boolean(resume) || started.length > 0 || passed > 0;

  return { catalog, resume, started, passed, continueId, continueLesson, begun };
}
