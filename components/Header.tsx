import React, { useState } from 'react';

interface HeaderProps {
  onNavigate: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setIsMenuOpen(false); // Close mobile menu on any link click
  };

  return (
    <header className="bg-dark-bg/80 backdrop-blur-sm sticky top-0 z-50 border-b border-dark-border">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        <div className="flex-shrink-0">
          <button onClick={() => handleNavClick('home')} className="flex items-center space-x-2 text-left">
              <svg className="h-8 w-8 text-brand-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.747h18" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18a6 6 0 100-12 6 6 0 000 12z" />
              </svg>
              <span className="text-2xl font-bold text-light-text">MySkills Academy</span>
          </button>
        </div>
        <div className="hidden md:flex items-center">
          <button className="bg-brand-primary text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-500 transition-all duration-300 transform hover:scale-105">
            Sign Up
          </button>
        </div>
        <div className="-mr-2 flex md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            type="button"
            className="bg-dark-card inline-flex items-center justify-center p-2 rounded-md text-medium-text hover:text-light-text hover:bg-dark-border focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-bg focus:ring-white"
            aria-controls="mobile-menu"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            {!isMenuOpen ? (
              <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            ) : (
              <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 sm:px-3">
             <button className="w-full mt-2 bg-brand-primary text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-500 transition-all duration-300">
                Sign Up
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;