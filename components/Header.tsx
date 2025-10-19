import React from 'react';
import { User } from '../types';
import { UserIcon, SettingsIcon } from './icons';

interface HeaderProps {
    user: User | null;
    studentName?: string | null;
    onLogout: () => void;
    onSettingsClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, studentName, onLogout, onSettingsClick }) => {
  const getDisplayName = () => {
    if (!user) return null;
    if (user.role === 'admin') return user.username;
    return studentName || user.username;
  }
  
  return (
    <header className="bg-white dark:bg-slate-800 shadow-sm dark:shadow-slate-700/50 sticky top-0 z-40">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-blue-600">NEXA</h1>
          </div>
          {user && (
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                    <UserIcon className="w-5 h-5" />
                    <span className="font-medium">Welcome, {getDisplayName()}</span>
                </div>
                
                <button
                  onClick={onSettingsClick}
                  className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                  aria-label="Settings"
                >
                  <SettingsIcon className="w-5 h-5" />
                </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;