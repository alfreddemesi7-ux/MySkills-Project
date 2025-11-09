import React, { forwardRef } from 'react';

interface CertificateProps {
  courseName: string;
  studentName: string;
  coordinatorName: string;
  courseId: number;
}

const Certificate = forwardRef<HTMLDivElement, CertificateProps>(({ courseName, studentName, coordinatorName, courseId }, ref) => {
  const completionDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const generateCertificateNumber = (cId: number) => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const randomSuffix = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `MSA-${cId.toString().padStart(3, '0')}-${year}${month}${day}-${randomSuffix}`;
  }

  const certificateNumber = generateCertificateNumber(courseId);

  return (
    <div ref={ref} className="w-[1100px] h-[850px] p-10 bg-white text-gray-800 font-serif flex flex-col items-center justify-center border-8 border-yellow-600">
      <div className="w-full h-full flex flex-col items-center justify-center border-4 border-yellow-700 relative">
        
        {/* Decorative elements */}
        <div className="absolute top-4 left-4 h-16 w-16 border-l-4 border-t-4 border-yellow-800"></div>
        <div className="absolute top-4 right-4 h-16 w-16 border-r-4 border-t-4 border-yellow-800"></div>
        <div className="absolute bottom-4 left-4 h-16 w-16 border-l-4 border-b-4 border-yellow-800"></div>
        <div className="absolute bottom-4 right-4 h-16 w-16 border-r-4 border-b-4 border-yellow-800"></div>

        <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-2">
                 <svg className="h-12 w-12 text-yellow-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v11.494m-9-5.747h18" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 18a6 6 0 100-12 6 6 0 000 12z" />
                </svg>
                <h1 className="text-5xl font-bold text-gray-700 tracking-wider">MySkills Academy</h1>
            </div>
            <div className="mb-8 text-sm text-gray-500">
                <p>Popondetta, Northern Province, PNG</p>
                <p>Phone: 675 70503551</p>
                <p className="mt-2 text-xs font-mono tracking-wider">Certificate No: {certificateNumber}</p>
            </div>

          <p className="text-4xl font-semibold text-yellow-800 mt-4 tracking-widest">
            Certificate of Completion
          </p>

          <p className="text-xl mt-12 text-gray-600">
            This certificate is proudly presented to
          </p>

          <p className="text-6xl font-['Satisfy'] text-gray-800 my-8 px-8 border-b-2 border-gray-400 inline-block">
            {studentName}
          </p>

          <p className="text-xl text-gray-600">
            for successfully completing the course
          </p>

          <p className="text-3xl font-bold text-gray-700 my-6">
            {`"${courseName}"`}
          </p>

          <p className="text-lg text-gray-600">
            on this day, {completionDate}.
          </p>
        </div>

        <div className="mt-auto w-full flex justify-between items-end px-16">
            <div className="text-center">
                <img src="https://storage.googleapis.com/aistudio-ux-team-data/RACE/signature.png" alt={`Signature of ${coordinatorName}`} className="h-16 mx-auto -mb-4" />
                <div className="w-64 border-t-2 border-gray-400 mt-2 pt-2">
                    <p className="text-sm font-semibold text-gray-600">Alfred Aru Demesi</p>
                    <p className="text-xs text-gray-500">Program Coordinator</p>
                </div>
            </div>
             <div className="flex items-end gap-x-4">
                <div className="h-24 w-24 opacity-90" title="Authenticity Guaranteed">
                    <svg viewBox="0 0 100 100" className="text-yellow-800" fill="currentColor">
                        <polygon points="20,80 35,60 50,80" fill="#ca8a04"/>
                        <polygon points="80,80 65,60 50,80" fill="#ca8a04"/>
                        <circle cx="50" cy="50" r="35" fill="#fde047"/>
                        <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="2"/>
                        <path d="M50 35 L55.878 46.122 L68.536 47.964 L59.268 56.878 L61.756 69.536 L50 63.5 L38.244 69.536 L40.732 56.878 L31.464 47.964 L44.122 46.122 Z" fill="currentColor"/>
                    </svg>
                </div>
                <div className="text-center">
                    <img src="https://storage.googleapis.com/aistudio-ux-team-data/RACE/stamp.png" alt="Official Stamp" className="h-24 w-24" />
                </div>
             </div>
        </div>
      </div>
    </div>
  );
});

export default Certificate;
