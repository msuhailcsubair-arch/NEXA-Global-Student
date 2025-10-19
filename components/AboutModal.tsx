import React from 'react';
import { AcademicCapIcon } from './icons';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4" onClick={onClose}>
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-2xl animate-fade-in-up" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <AcademicCapIcon className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">About This App</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">&times;</button>
        </div>
        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6 text-slate-700 dark:text-slate-300">
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200">Developed & Created by:</h3>
            <p>Suhail Zubair</p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200">Version:</h3>
            <p>1.0.0</p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200">Purpose:</h3>
            <p>To simplify and modernize global student information management — enabling institutions to handle student data, academics, and communication in a secure, centralized, and efficient way.</p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200">Features:</h3>
            <ul className="list-disc list-inside space-y-1 mt-1">
              <li>Global student record management</li>
              <li>Academic tracking and reporting</li>
              <li>Attendance and performance analytics</li>
              <li>Secure data storage with cloud access</li>
              <li>Multi-language and cross-platform support</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200">Email:</h3>
            <a href="mailto:msuhailcsubair@gmail.com" className="text-blue-600 hover:underline">msuhailcsubair@gmail.com</a>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200">Website:</h3>
            <a href="https://globalstudentversal.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">globalstudentversal.com</a>
          </div>
        </div>
        <div className="p-4 bg-slate-50 dark:bg-slate-700/50 flex justify-end gap-4 rounded-b-lg">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutModal;