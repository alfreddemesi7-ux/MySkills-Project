import React from 'react';
import { CourseCategory } from '../types';

interface CategoryCardProps {
  category: CourseCategory;
  onNavigate: (page: string) => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category, onNavigate }) => {
  const Icon = category.icon;

  return (
    <button
      onClick={() => onNavigate(category.id)}
      className="group relative text-left w-full h-full flex flex-col bg-dark-card p-6 rounded-xl border border-dark-border hover:border-brand-primary/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-primary"
    >
      <div className="absolute -inset-px rounded-xl border-2 border-transparent opacity-0 [background:linear-gradient(var(--quick-links-hover-bg,theme(colors.brand-primary.300)),var(--quick-links-hover-bg,theme(colors.brand-primary.300)))_padding-box,linear-gradient(to_top,theme(colors.indigo.400),theme(colors.cyan.400),theme(colors.emerald.500))_border-box] group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="relative h-full flex flex-col">
        <div className="mb-4">
          <span className="inline-flex items-center justify-center p-3 bg-brand-primary/10 rounded-lg">
            <Icon className="h-8 w-8 text-brand-primary" />
          </span>
        </div>
        <h3 className="text-xl font-semibold text-light-text">{category.name}</h3>
        <p className="mt-2 text-medium-text text-sm flex-grow">{category.description}</p>
        <div className="mt-4">
          <span className="text-sm font-semibold text-brand-secondary group-hover:text-emerald-400 transition-colors">
            View Courses ({category.courses.length}) <span aria-hidden="true">&rarr;</span>
          </span>
        </div>
      </div>
    </button>
  );
};

export default CategoryCard;
