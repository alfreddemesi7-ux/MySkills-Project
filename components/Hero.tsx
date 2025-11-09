
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden py-24 sm:py-32">
        <div aria-hidden="true" className="absolute -top-96 left-1/2 -z-10 flex -translate-x-1/2 transform-gpu blur-3xl">
            <div className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20" style={{clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)'}}></div>
        </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-light-text sm:text-5xl md:text-6xl">
          <span className="block">Unlock Your</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
            Professional Potential
          </span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-medium-text sm:text-xl">
          MySkills Academy provides foundational courses across key professional areas to give you the broad knowledge needed to succeed in any industry. Start your learning journey today.
        </p>
        <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center">
          <div className="space-y-4 sm:space-y-0 sm:mx-auto sm:inline-grid sm:grid-cols-1 sm:gap-5">
            <a
              href="#courses"
              className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-primary hover:bg-indigo-500 transition-transform duration-300 transform hover:scale-105 md:py-4 md:text-lg md:px-10"
            >
              Explore Courses
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;