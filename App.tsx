import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CourseList from './components/CourseList';
import Footer from './components/Footer';
import BusinessCourses from './pages/BusinessCourses';
import CommunicationCourses from './pages/CommunicationCourses';
import LeadershipCourses from './pages/LeadershipCourses';
import PublicSpeakingCourses from './pages/PublicSpeakingCourses';
import EthicsCourses from './pages/EthicsCourses';
import CourseDetail from './pages/CourseDetail';

function App() {
  const [page, setPage] = useState('home');
  const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null);

  const handleNavigate = (targetPage: string, courseId?: number) => {
    setPage(targetPage);
    setSelectedCourseId(courseId || null);
    window.scrollTo(0, 0); // Scroll to top on page change for better UX
  };

  return (
    <div className="bg-dark-bg min-h-screen font-sans text-light-text antialiased">
      <Header onNavigate={handleNavigate} />
      <main>
        {page === 'home' && (
          <>
            <Hero />
            <CourseList onNavigate={handleNavigate} />
          </>
        )}
        {page === 'business' && <BusinessCourses onNavigate={handleNavigate} />}
        {page === 'communication' && <CommunicationCourses onNavigate={handleNavigate} />}
        {page === 'leadership' && <LeadershipCourses onNavigate={handleNavigate} />}
        {page === 'public-speaking' && <PublicSpeakingCourses onNavigate={handleNavigate} />}
        {page === 'ethics' && <EthicsCourses onNavigate={handleNavigate} />}
        {page === 'course' && selectedCourseId && (
          <CourseDetail courseId={selectedCourseId} onNavigate={handleNavigate} />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;