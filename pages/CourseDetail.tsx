import React, { useState, useMemo, useRef, useEffect } from 'react';
import { COURSE_CATEGORIES } from '../constants';
import { CourseModule } from '../types';
import Certificate from '../components/Certificate';

// To satisfy TypeScript for the globally included libraries
declare const html2canvas: any;
declare const jspdf: any;


interface CourseDetailProps {
    courseId: number;
    onNavigate: (page: string, courseId?: number) => void;
}

const CourseDetail: React.FC<CourseDetailProps> = ({ courseId, onNavigate }) => {
    const [activeModuleId, setActiveModuleId] = useState<number | null>(null);
    const [completedModules, setCompletedModules] = useState<Set<number>>(new Set());
    const [studentName, setStudentName] = useState('');
    const [showNamePrompt, setShowNamePrompt] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [hasDownloaded, setHasDownloaded] = useState(false);
    const certificateRef = useRef(null);

    const { course, category } = useMemo(() => {
        for (const cat of COURSE_CATEGORIES) {
            const foundCourse = cat.courses.find(c => c.id === courseId);
            if (foundCourse) {
                return { course: foundCourse, category: cat };
            }
        }
        return { course: null, category: null };
    }, [courseId]);
    
    const totalModules = course?.modules?.length || 0;
    const allModulesCompleted = useMemo(() => totalModules > 0 && completedModules.size === totalModules, [completedModules.size, totalModules]);
    const progress = totalModules > 0 ? (completedModules.size / totalModules) * 100 : 0;
    
    useEffect(() => {
        if (allModulesCompleted && !hasDownloaded && !isGenerating) {
            setShowNamePrompt(true);
        }
    }, [allModulesCompleted, hasDownloaded, isGenerating]);


    if (!course || !category) {
        return (
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <h2 className="text-2xl font-bold text-light-text">Course not found.</h2>
                <button
                    onClick={() => onNavigate('home')}
                    className="mt-4 px-6 py-2 border border-transparent text-base font-medium rounded-md text-white bg-brand-primary hover:bg-indigo-500"
                >
                    Back to Home
                </button>
            </div>
        );
    }
    
    const activeModule = course.modules?.find(m => m.id === activeModuleId);

    const handleModuleSelect = (moduleId: number) => {
        setActiveModuleId(moduleId);
    };

    const handleMarkComplete = () => {
        if (activeModuleId) {
            const newCompleted = new Set(completedModules);
            newCompleted.add(activeModuleId);
            setCompletedModules(newCompleted);

            const currentIndex = course.modules.findIndex(m => m.id === activeModuleId);
            if (currentIndex + 1 < totalModules) {
                setActiveModuleId(course.modules[currentIndex + 1].id);
            } else {
                setActiveModuleId(null);
            }
        }
    };

    const handleDownloadCertificate = () => {
        const input = certificateRef.current;
        if (input) {
            setIsGenerating(true);
            html2canvas(input, { scale: 2 }).then((canvas: any) => {
                const imgData = canvas.toDataURL('image/png');
                const pdf = new jspdf.jsPDF({
                    orientation: 'landscape',
                    unit: 'px',
                    format: [canvas.width, canvas.height]
                });
                pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
                pdf.save(`MySkills_Academy_Certificate_${course.title.replace(/\s/g, '_')}.pdf`);
                setIsGenerating(false);
                setHasDownloaded(true);
            });
        }
    };

    const handleNameSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!studentName.trim()) return;

        setShowNamePrompt(false);
        // Timeout allows the hidden certificate to re-render with the new name
        // before we capture it with html2canvas.
        setTimeout(handleDownloadCertificate, 500);
    };

    const parseContent = (content: string) => {
        return content.split('\n\n').map((paragraph, index) => {
             if (paragraph.startsWith('### ')) {
                return <h3 key={index} className="text-2xl font-semibold text-light-text mt-6 mb-3">{paragraph.substring(4)}</h3>;
            }
             if (paragraph.startsWith('- ')) {
                 const items = paragraph.split('\n').map((item, i) => (
                    <li key={i} className="flex items-start">
                        <svg className="h-5 w-5 text-brand-secondary flex-shrink-0 mr-3 mt-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                        <span>{item.substring(2)}</span>
                    </li>
                ));
                return <ul key={index} className="space-y-2 mt-4">{items}</ul>
            }
            return <p key={index} className="text-medium-text leading-relaxed">{paragraph}</p>;
        });
    };

    return (
        <section className="py-20 sm:py-24">
             {/* Certificate is rendered off-screen, ready for capture */}
            <div style={{ position: 'absolute', left: '-9999px', top: '-9999px' }}>
                <Certificate 
                    ref={certificateRef}
                    courseName={course.title} 
                    studentName={studentName || "Valued Student"} 
                    coordinatorName="Alfred Aru Demesi"
                    courseId={course.id}
                />
            </div>

            {/* Modal to get student's name */}
            {showNamePrompt && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true" aria-labelledby="name-prompt-title">
                    <div className="bg-dark-card p-8 rounded-xl border border-dark-border max-w-md w-full text-center shadow-2xl">
                        <h2 id="name-prompt-title" className="text-2xl font-bold text-light-text">Congratulations!</h2>
                        <p className="mt-2 text-medium-text">You've completed the course. Please enter your full name as you would like it to appear on your certificate.</p>
                        <form onSubmit={handleNameSubmit} className="mt-6">
                            <label htmlFor="studentName" className="sr-only">Full name for certificate</label>
                            <input
                                id="studentName"
                                type="text"
                                value={studentName}
                                onChange={(e) => setStudentName(e.target.value)}
                                placeholder="e.g., Jane Doe"
                                className="w-full p-3 bg-dark-bg border border-dark-border rounded-lg text-light-text focus:ring-2 focus:ring-brand-primary focus:outline-none"
                                required
                                autoFocus
                            />
                            <button
                                type="submit"
                                disabled={!studentName.trim()}
                                className="mt-4 w-full bg-brand-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-500 transition-all duration-300 disabled:bg-indigo-800 disabled:cursor-not-allowed"
                            >
                                Download My Certificate
                            </button>
                        </form>
                    </div>
                </div>
            )}

            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-10">
                    <button onClick={() => onNavigate(category.id)} className="text-sm font-medium text-brand-primary hover:text-indigo-400 flex items-center group">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to {category.name}
                    </button>
                </div>

                <header className="mb-12 text-center">
                    <p className="text-base font-semibold leading-7 text-brand-secondary">{category.name}</p>
                    <h1 className="mt-2 text-4xl font-bold tracking-tight text-light-text sm:text-5xl">{course.title}</h1>
                    <p className="mt-6 max-w-3xl mx-auto text-xl leading-8 text-medium-text">{course.longDescription || course.description}</p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <aside>
                         <h2 className="text-2xl font-semibold text-light-text mb-4">Course Syllabus</h2>
                         <div className="bg-dark-card p-6 rounded-xl border border-dark-border">
                            <div className="mb-4">
                                <p className="text-sm text-medium-text mb-1">{Math.round(progress)}% Complete</p>
                                <div className="w-full bg-dark-border rounded-full h-2.5">
                                    <div className="bg-brand-secondary h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                {course.modules?.map((module, index) => (
                                    <button 
                                        key={module.id} 
                                        onClick={() => handleModuleSelect(module.id)}
                                        className={`w-full text-left p-4 rounded-lg transition-colors flex items-center justify-between ${activeModuleId === module.id ? 'bg-brand-primary/20' : 'hover:bg-dark-border/50'}`}
                                    >
                                        <div>
                                            <p className="font-semibold text-brand-primary text-xs">Module {index + 1}</p>
                                            <p className="font-medium text-light-text">{module.title}</p>
                                        </div>
                                        {completedModules.has(module.id) && (
                                            <svg className="h-6 w-6 text-brand-secondary flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </aside>

                    <div className="lg:col-span-2">
                       <div className="bg-dark-card p-8 rounded-xl border border-dark-border min-h-[500px]">
                           {activeModule ? (
                               <div>
                                   <h2 className="text-3xl font-bold text-light-text">{activeModule.title}</h2>
                                   <div className="mt-6 space-y-4">{parseContent(activeModule.content)}</div>
                                   <div className="mt-8 border-t border-dark-border pt-6">
                                       <button 
                                        onClick={handleMarkComplete}
                                        disabled={completedModules.has(activeModuleId)}
                                        className="w-full bg-brand-secondary text-white font-bold py-3 px-4 rounded-lg hover:bg-emerald-500 transition-all duration-300 transform hover:scale-105 disabled:bg-emerald-800 disabled:cursor-not-allowed disabled:scale-100"
                                       >
                                           {completedModules.has(activeModuleId) ? 'Completed!' : 'Mark as Complete'}
                                       </button>
                                   </div>
                               </div>
                           ) : (
                               <div className="flex flex-col items-center justify-center h-full text-center">
                                    {allModulesCompleted ? (
                                        <>
                                            <svg className="h-16 w-16 text-brand-secondary mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <h2 className="text-2xl font-bold text-light-text">Congratulations!</h2>
                                            <p className="mt-2 text-medium-text">
                                                {isGenerating 
                                                    ? 'Generating your certificate...' 
                                                    : hasDownloaded
                                                        ? 'Your certificate has been downloaded. Check your downloads folder.'
                                                        : 'You have completed all modules for this course.'
                                                }
                                            </p>
                                        </>
                                    ) : (
                                        <>
                                            <h2 className="text-2xl font-bold text-light-text">Welcome to the Course!</h2>
                                            <p className="mt-2 text-medium-text">Select a module from the syllabus on the left to begin your learning journey.</p>
                                            <button 
                                                onClick={() => handleModuleSelect(course.modules?.[0]?.id)}
                                                className="mt-6 w-full max-w-xs bg-brand-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-500 transition-all duration-300"
                                            >
                                                Start Learning
                                            </button>
                                        </>
                                    )}
                               </div>
                           )}
                       </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default CourseDetail;