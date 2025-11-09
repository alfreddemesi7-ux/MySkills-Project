import React from 'react';
import { COURSE_CATEGORIES } from '../constants';
import CategoryCard from './CategoryCard';

interface CourseListProps {
  onNavigate: (page: string) => void;
}

const CourseList: React.FC<CourseListProps> = ({ onNavigate }) => {
  return (
    <section id="courses" className="py-20 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold leading-7 text-brand-primary">Our Curriculum</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-light-text sm:text-4xl">
            Explore Our Course Categories
          </p>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-medium-text">
            We've organized our courses into distinct categories to help you find the perfect learning path. Click on a category to explore the courses within it.
          </p>
        </div>
        
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {COURSE_CATEGORIES.map((category) => (
                <CategoryCard key={category.id} category={category} onNavigate={onNavigate} />
            ))}
        </div>

      </div>
    </section>
  );
};

export default CourseList;