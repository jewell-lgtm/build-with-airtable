import { course, modules, lessons } from "./mock";
import type { LessonWithContext, ModuleWithLessons } from "./types";

export function getCourse() {
  return course;
}

export function getModulesWithLessons(): ModuleWithLessons[] {
  return modules
    .sort((a, b) => a.order - b.order)
    .map((mod) => ({
      ...mod,
      lessons: lessons
        .filter((l) => l.moduleId === mod.id)
        .sort((a, b) => a.order - b.order),
    }));
}

export function getAllLessons() {
  const sorted = getModulesWithLessons().flatMap((m) => m.lessons);
  return sorted;
}

export function getLessonBySlug(slug: string): LessonWithContext | null {
  const all = getAllLessons();
  const idx = all.findIndex((l) => l.slug === slug);
  if (idx === -1) return null;

  const lesson = all[idx];
  const mod = modules.find((m) => m.id === lesson.moduleId)!;

  return {
    ...lesson,
    module: mod,
    prev: idx > 0 ? { slug: all[idx - 1].slug, title: all[idx - 1].title } : null,
    next: idx < all.length - 1 ? { slug: all[idx + 1].slug, title: all[idx + 1].title } : null,
  };
}

export function getPublishedLessons() {
  return getAllLessons().filter((l) => l.status === "published");
}
