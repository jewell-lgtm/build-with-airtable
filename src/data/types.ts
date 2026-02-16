export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  coverImage?: string;
  status: "draft" | "published";
}

export interface Module {
  id: string;
  title: string;
  order: number;
  courseId: string;
}

export interface Lesson {
  id: string;
  title: string;
  slug: string;
  order: number;
  content: string;
  moduleId: string;
  status: "draft" | "published";
}

export interface LessonWithContext extends Lesson {
  module: Module;
  prev: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
}

export interface ModuleWithLessons extends Module {
  lessons: Lesson[];
}
