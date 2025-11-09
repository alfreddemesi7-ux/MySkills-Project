import React from 'react';
import { COURSE_CATEGORIES } from '../constants';
import CourseCard from '../components/CourseCard';

interface PublicSpeakingCoursesProps {
    onNavigate: (page: string, courseId?: number) => void;
}

const PublicSpeakingCourses: React.FC<PublicSpeakingCoursesProps> = ({ onNavigate }) => {
    const category = COURSE_CATEGORIES.find(cat => cat.id === 'public-speaking');

    if (!category) {
        return (
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <h2 className="text-2xl font-bold text-light-text">Public Speaking courses not found.</h2>
                <button
                    onClick={() => onNavigate('home')}
                    className="mt-4 px-6 py-2 border border-transparent text-base font-medium rounded-md text-white bg-brand-primary hover:bg-indigo-500"
                >
                    Back to Home
                </button>
            </div>
        );
    }
    
    const handleCourseClick = (courseId: number) => {
        onNavigate('course', courseId);
    };

    return (
        <section id="public-speaking-courses" className="py-20 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <button onClick={() => onNavigate('home')} className="text-sm font-medium text-brand-primary hover:text-indigo-400 flex items-center group">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to all categories
                    </button>
                </div>
                <div className="text-center">
                    <h1 className="text-4xl font-bold tracking-tight text-light-text sm:text-5xl">
                        {category.name}
                    </h1>
                    <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-medium-text">
                        {category.description}
                    </p>
                </div>
                <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {category.courses.map((course) => (
                        <CourseCard 
                            key={course.id} 
                            course={course} 
                            categoryName={category.name}
                            onNavigateToCourse={handleCourseClick}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PublicSpeakingCourses;