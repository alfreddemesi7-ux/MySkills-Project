import React from 'react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  categoryName?: string;
  onNavigateToCourse: (courseId: number) => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, categoryName, onNavigateToCourse }) => {
  const Icon = course.icon;

  return (
    <div className="group relative flex flex-col h-full bg-dark-card p-6 rounded-xl border border-dark-border hover:border-brand-primary/50 transition-all duration-300">
        <div className="absolute -inset-px rounded-xl border-2 border-transparent opacity-0 [background:linear-gradient(var(--quick-links-hover-bg,theme(colors.brand-primary.300)),var(--quick-links-hover-bg,theme(colors.brand-primary.300)))_padding-box,linear-gradient(to_top,theme(colors.indigo.400),theme(colors.cyan.400),theme(colors.emerald.500))_border-box] group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="relative h-full flex flex-col">
            {categoryName && (
                <p className="text-xs font-semibold text-brand-secondary uppercase tracking-wider mb-3">
                    {categoryName}
                </p>
            )}
            <div className="mb-4">
            <span className="inline-flex items-center justify-center p-3 bg-brand-primary/10 rounded-lg">
                <Icon className="h-8 w-8 text-brand-primary" />
            </span>
            </div>
            <h3 className="text-xl font-semibold text-light-text">{course.title}</h3>
            <p className="mt-2 text-medium-text text-sm flex-grow">{course.description}</p>
            <div className="mt-4">
                <button onClick={() => onNavigateToCourse(course.id)} className="text-sm font-semibold text-brand-secondary group-hover:text-emerald-400 transition-colors">
                    Learn More <span aria-hidden="true">&rarr;</span>
                </button>
            </div>
        </div>
    </div>
  );
};

export default CourseCard;