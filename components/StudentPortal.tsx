import React from 'react';
import { Student, Institution } from '../types';
// Fix: Correct import from the now-existing icons component
import { AcademicCapIcon, BriefcaseIcon, CalendarIcon, ChartBarIcon, DocumentIcon, ExclamationTriangleIcon, IDCardIcon, LightbulbIcon, MailIcon, TrophyIcon, UserIcon } from './icons';

interface StudentPortalProps {
  student: Student;
  institution: Institution | null;
}

const PortalCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode; className?: string }> = ({ icon, title, children, className = '' }) => (
    <div className={`bg-white dark:bg-slate-800 rounded-lg shadow-sm p-6 ${className}`}>
        <div className="flex items-center mb-4">
            <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center text-blue-500">
                {icon}
            </div>
            <h3 className="ml-3 text-xl font-bold text-slate-800 dark:text-slate-200">{title}</h3>
        </div>
        <div className="text-slate-600 dark:text-slate-300">
            {children}
        </div>
    </div>
);

const StudentPortal: React.FC<StudentPortalProps> = ({ student, institution }) => {
  return (
    <div className="p-4 md:p-8 animate-fade-in">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100">{student.name}</h1>
            <p className="text-xl text-blue-600 font-medium">{student.course}</p>
            {institution && <p className="text-md text-slate-500 dark:text-slate-400 mt-1">{institution.name}</p>}
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Column */}
            <div className="lg:col-span-1 flex flex-col gap-6">
                <PortalCard icon={<UserIcon className="w-6 h-6"/>} title="Personal Details">
                     <ul className="space-y-3 text-sm">
                        <li className="flex items-center"><IDCardIcon className="w-5 h-5 mr-3 text-slate-400" /> <strong>ID:</strong><span className="ml-2">{student.studentIdNumber}</span></li>
                        {student.satsNumber && <li className="flex items-center"><IDCardIcon className="w-5 h-5 mr-3 text-slate-400" /> <strong>SATS:</strong><span className="ml-2">{student.satsNumber}</span></li>}
                        <li className="flex items-center"><CalendarIcon className="w-5 h-5 mr-3 text-slate-400" /> <strong>Born:</strong><span className="ml-2">{new Date(student.dateOfBirth).toLocaleDateString()}</span></li>
                        <li className="flex items-center"><MailIcon className="w-5 h-5 mr-3 text-slate-400" /> <strong>Email:</strong><span className="ml-2 break-all">{student.contactEmail}</span></li>
                        <li className="flex items-center"><AcademicCapIcon className="w-5 h-5 mr-3 text-slate-400" /> <strong>Graduation Year:</strong><span className="ml-2">{student.graduationYear}</span></li>
                    </ul>
                </PortalCard>
                 <PortalCard icon={<ChartBarIcon className="w-6 h-6"/>} title="Status & Progress">
                    <p className="text-sm mb-2">Overall course completion:</p>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-4">
                        <div 
                            className="bg-blue-600 h-4 rounded-full text-center text-white text-xs font-bold transition-all duration-1000" 
                            style={{ width: `${student.progress}%` }}
                        >
                           {student.progress}%
                        </div>
                    </div>
                </PortalCard>
                <PortalCard icon={<LightbulbIcon className="w-6 h-6"/>} title="Interests">
                    <div className="flex flex-wrap gap-2">
                        {student.interests.map(item => <span key={item} className="bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-300 text-xs font-medium px-2.5 py-1 rounded-full">{item}</span>)}
                    </div>
                </PortalCard>
                 <PortalCard icon={<ExclamationTriangleIcon className="w-6 h-6"/>} title="Areas for Improvement">
                     <ul className="list-disc list-inside space-y-1 text-sm">
                        {student.weaknesses.map(item => <li key={item}>{item}</li>)}
                    </ul>
                </PortalCard>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-2 flex flex-col gap-6">
                <PortalCard icon={<AcademicCapIcon className="w-6 h-6"/>} title="Educational History">
                    <ul className="space-y-4">
                        {student.educationalHistory.map((item, i) => (
                            <li key={i} className="border-l-2 border-blue-200 dark:border-blue-800 pl-4">
                                <p className="font-bold">{item.degree}</p>
                                <p className="text-sm">{item.school} - <span className="text-slate-500 dark:text-slate-400">{item.year}</span></p>
                            </li>
                        ))}
                    </ul>
                </PortalCard>
                 <PortalCard icon={<BriefcaseIcon className="w-6 h-6"/>} title="Experience">
                     <ul className="space-y-4">
                        {student.experience.map((item, i) => (
                            <li key={i}>
                                <p className="font-bold">{item.title} at {item.company}</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{item.duration}</p>
                                <p className="text-sm">{item.description}</p>
                            </li>
                        ))}
                    </ul>
                </PortalCard>
                <PortalCard icon={<TrophyIcon className="w-6 h-6"/>} title="Achievements">
                    <ul className="space-y-4">
                        {student.achievements.map((item, i) => (
                            <li key={i}>
                                <p className="font-bold">{item.title} <span className="text-sm font-normal text-slate-500 dark:text-slate-400">({item.year})</span></p>
                                <p className="text-sm">{item.description}</p>
                            </li>
                        ))}
                    </ul>
                </PortalCard>
                <PortalCard icon={<DocumentIcon className="w-6 h-6"/>} title="Documents">
                    <ul className="divide-y divide-slate-200 dark:divide-slate-700">
                        {student.documents.map((doc, i) =>(
                            <li key={i} className="py-2 flex justify-between items-center">
                                <span className="text-sm font-medium">{doc.name}</span>
                                <a href={doc.url} download className="text-sm text-blue-600 hover:underline">Download</a>
                            </li>
                        ))}
                    </ul>
                </PortalCard>
            </div>

        </div>
      </div>
    </div>
  );
};

export default StudentPortal;