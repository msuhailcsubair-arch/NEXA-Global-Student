import React, { useState, useEffect } from 'react';
import AboutModal from './AboutModal';
import { 
  InformationCircleIcon, 
  LogoutIcon, 
  ChevronLeftIcon, 
  ChevronRightIcon,
  SunIcon,
  GlobeAltIcon,
  BellIcon
} from './icons';

interface SettingsPageProps {
  onClose: () => void;
  onLogout: () => void;
}

const SettingsItem: React.FC<{icon: React.ReactNode, title: string, children: React.ReactNode}> = ({ icon, title, children }) => (
  <li className="p-4 flex items-center justify-between">
    <div className="flex items-center gap-4">
      {icon}
      <span className="text-slate-800 dark:text-slate-200 font-medium">{title}</span>
    </div>
    {children}
  </li>
);

const ToggleSwitch: React.FC<{checked: boolean, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void}> = ({ checked, onChange }) => (
  <label className="relative inline-flex items-center cursor-pointer">
    <input type="checkbox" checked={checked} onChange={onChange} className="sr-only peer" />
    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-blue-600"></div>
  </label>
);

const SettingsPage: React.FC<SettingsPageProps> = ({ onClose, onLogout }) => {
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'system');
  const [language, setLanguage] = useState(localStorage.getItem('language') || 'English');
  const [emailAlerts, setEmailAlerts] = useState(JSON.parse(localStorage.getItem('emailAlerts') || 'true'));
  const [pushAlerts, setPushAlerts] = useState(JSON.parse(localStorage.getItem('pushAlerts') || 'false'));

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value);
    localStorage.setItem('language', e.target.value);
  };
  
  const handleEmailAlertsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmailAlerts(e.target.checked);
    localStorage.setItem('emailAlerts', JSON.stringify(e.target.checked));
  };

  const handlePushAlertsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPushAlerts(e.target.checked);
    localStorage.setItem('pushAlerts', JSON.stringify(e.target.checked));
  };


  return (
    <>
      <div className="p-4 sm:p-6 lg:p-8 animate-fade-in">
        <div className="max-w-2xl mx-auto">
          {/* Page Header */}
          <div className="relative flex items-center justify-center mb-6">
            <button 
              onClick={onClose} 
              className="absolute left-0 p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              aria-label="Back"
            >
              <ChevronLeftIcon className="w-6 h-6 text-slate-700 dark:text-slate-300" />
            </button>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Settings</h1>
          </div>

          {/* Settings Groups */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm overflow-hidden">
                <h2 className="p-4 text-sm font-semibold text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">Appearance</h2>
                <ul className="divide-y divide-slate-200 dark:divide-slate-700">
                    <SettingsItem icon={<SunIcon className="w-6 h-6 text-slate-500 dark:text-slate-400" />} title="Theme">
                        <select value={theme} onChange={(e) => setTheme(e.target.value)} className="bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-600 rounded-md p-1.5 text-sm">
                            <option value="light">Light</option>
                            <option value="dark">Dark</option>
                            <option value="system">System</option>
                        </select>
                    </SettingsItem>
                    <SettingsItem icon={<GlobeAltIcon className="w-6 h-6 text-slate-500 dark:text-slate-400" />} title="Language">
                       <select value={language} onChange={handleLanguageChange} className="bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-600 rounded-md p-1.5 text-sm">
                            <option>English</option>
                            <option>Español</option>
                            <option>Français</option>
                            <option>Deutsch</option>
                        </select>
                    </SettingsItem>
                </ul>
            </div>
            
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm overflow-hidden">
                <h2 className="p-4 text-sm font-semibold text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">Notifications</h2>
                <ul className="divide-y divide-slate-200 dark:divide-slate-700">
                    <SettingsItem icon={<BellIcon className="w-6 h-6 text-slate-500 dark:text-slate-400" />} title="Email Notifications">
                       <ToggleSwitch checked={emailAlerts} onChange={handleEmailAlertsChange} />
                    </SettingsItem>
                     <SettingsItem icon={<BellIcon className="w-6 h-6 text-slate-500 dark:text-slate-400" />} title="Push Notifications">
                       <ToggleSwitch checked={pushAlerts} onChange={handlePushAlertsChange} />
                    </SettingsItem>
                </ul>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm overflow-hidden">
                 <h2 className="p-4 text-sm font-semibold text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">General</h2>
                <ul className="divide-y divide-slate-200 dark:divide-slate-700">
                  <li>
                    <button
                      onClick={() => setIsAboutModalOpen(true)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-blue-50 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <InformationCircleIcon className="w-6 h-6 text-slate-500 dark:text-slate-400" />
                        <span className="text-slate-800 dark:text-slate-200 font-medium">About</span>
                      </div>
                      <ChevronRightIcon className="w-5 h-5 text-slate-400" />
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={onLogout}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-blue-50 dark:hover:bg-slate-700/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <LogoutIcon className="w-6 h-6 text-slate-500 dark:text-slate-400" />
                        <span className="text-slate-800 dark:text-slate-200 font-medium">Logout</span>
                      </div>
                       <ChevronRightIcon className="w-5 h-5 text-slate-400" />
                    </button>
                  </li>
                </ul>
            </div>

          </div>
        </div>
      </div>
      <AboutModal isOpen={isAboutModalOpen} onClose={() => setIsAboutModalOpen(false)} />
    </>
  );
};

export default SettingsPage;