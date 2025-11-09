// FIX: Import React to use React types.
import React from 'react';

export interface CourseModule {
  id: number;
  title: string;
  description: string;
  content: string;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  longDescription?: string;
  icon: React.ComponentType<{ className?: string }>;
  learningObjectives?: string[];
  modules?: CourseModule[];
}

export interface CourseCategory {
  id: string;
  name: string;
  description: string;
  courses: Course[];
  icon: React.ComponentType<{ className?: string }>;
}