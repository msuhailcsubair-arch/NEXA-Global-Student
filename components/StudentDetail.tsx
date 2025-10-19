import React, { useState, useEffect } from 'react';
import { Student } from '../types';
import { generateStudentSummary } from '../services/geminiService';
import { AcademicCapIcon, BriefcaseIcon, ChartBarIcon, LightbulbIcon, TrophyIcon, UserIcon } from './icons';

interface StudentDetailProps {
  student: Student;
  onBack: () => void;
}

const DetailSection: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div>
        <div className="flex items-center mb-2">
            <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-blue-500">
                {icon}
            </div>
            <h4 className="ml-2 text-lg font-bold text-slate-800">{title}</h4>
        </div>
        <div className="pl-8 text-slate-600 text-sm space-y-1">
            {children}
        </div>
    </div>
);

const StudentDetail: React.FC<StudentDetailProps> = ({ student, onBack }) => {
    const [summary, setSummary] = useState<string>('Generating summary...');

    useEffect(() => {
        const fetchSummary = async () => {
            const result = await generateStudentSummary(student);
            setSummary(result);
        };

        fetchSummary();
    }, [student]);

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 animate-fade-in">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">{student.name}</h2>
          <p className="text-blue-600 font-medium">{student.course}</p>
        </div>
        <button onClick={onBack} className="text-sm text-blue-600 hover:underline">
          &larr; Back to list
        </button>
      </div>

      <div className="border-t border-slate-200 pt-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">AI-Powered Summary</h3>
        <p className="bg-slate-100 p-4 rounded-lg text-slate-700 italic text-sm">{summary}</p>
      </div>
      
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
        <DetailSection icon={<UserIcon className="w-5 h-5" />} title="Personal Info">
            <p><strong>ID:</strong> {student.studentIdNumber}</p>
            {student.satsNumber && <p><strong>SATS Number:</strong> {student.satsNumber}</p>}
            <p><strong>Email:</strong> {student.contactEmail}</p>
            <p><strong>DOB:</strong> {new Date(student.dateOfBirth).toLocaleDateString()}</p>
        </DetailSection>

        <DetailSection icon={<ChartBarIcon className="w-5 h-5" />} title="Progress">
            <p>Overall progress: {student.progress}%</p>
        </DetailSection>

        <DetailSection icon={<LightbulbIcon className="w-5 h-5" />} title="Interests & Weaknesses">
            <p><strong>Interests:</strong> {student.interests.join(', ')}</p>
            <p><strong>Areas for Improvement:</strong> {student.weaknesses.join(', ')}</p>
        </DetailSection>

        <DetailSection icon={<AcademicCapIcon className="w-5 h-5" />} title="Education">
             {student.educationalHistory.map((e, i) => <p key={i}>{e.degree} at {e.school} ({e.year})</p>)}
        </DetailSection>

        <DetailSection icon={<BriefcaseIcon className="w-5 h-5" />} title="Experience">
            {student.experience.map((e, i) => <p key={i}>{e.title} at {e.company}</p>)}
        </DetailSection>

         <DetailSection icon={<TrophyIcon className="w-5 h-5" />} title="Achievements">
             {student.achievements.map((a, i) => <p key={i}>{a.title} ({a.year})</p>)}
        </DetailSection>
      </div>
    </div>
  );
};

export default StudentDetail;