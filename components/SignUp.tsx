import React, { useState } from 'react';
import { User } from '../types';
import { UserPlusIcon } from './icons';

interface SignUpProps {
    onSignup: (newUser: Omit<User, 'studentId'>, studentDetails: { name: string; institutionName: string; satsNumber: string; graduationYear: number; studentIdNumber: string; }) => boolean;
    onSwitchToLogin: () => void;
}

const SignUp: React.FC<SignUpProps> = ({ onSignup, onSwitchToLogin }) => {
    const [name, setName] = useState('');
    const [username, setUsername] = useState('');
    const [registerNumber, setRegisterNumber] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [institutionName, setInstitutionName] = useState('');
    const [satsNumber, setSatsNumber] = useState('');
    const [graduationYear, setGraduationYear] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        if (username !== registerNumber && (satsNumber === '' || username !== satsNumber)) {
            setError('Username must be your Register Number or SATS Number.');
            return;
        }

        if (!institutionName) {
             setError('Please enter your institution name.');
             return;
        }

        if (!graduationYear || isNaN(parseInt(graduationYear))) {
            setError('Please enter a valid graduation year.');
            return;
        }
        
        const success = onSignup(
            { username, password, role: 'student' },
            { name, institutionName, satsNumber, graduationYear: parseInt(graduationYear), studentIdNumber: registerNumber }
        );

        if (!success) {
            setError('A user with this username already exists.');
        }
    };


    return (
        <div className="flex items-center justify-center min-h-screen bg-blue-50 dark:bg-slate-900 p-4">
            <div className="w-full max-w-md p-8 space-y-6 bg-white dark:bg-slate-800 rounded-lg shadow-lg animate-fade-in-up">
                <div className="text-center">
                    <UserPlusIcon className="mx-auto h-12 w-12 text-blue-500" />
                    <h2 className="mt-4 text-3xl font-extrabold text-slate-900 dark:text-slate-100">
                        Create Student Account
                    </h2>
                </div>
                <form className="space-y-4" onSubmit={handleSubmit}>
                    
                    <div>
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
                        <input type="text" required value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full input" />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Username</label>
                        <input type="text" required value={username} onChange={e => setUsername(e.target.value)} className="mt-1 block w-full input" />
                         <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Must be your Register Number or SATS Number.</p>
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Register Number</label>
                        <input type="text" required value={registerNumber} onChange={e => setRegisterNumber(e.target.value)} className="mt-1 block w-full input" />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">SATS Number (Optional)</label>
                        <input type="text" value={satsNumber} onChange={e => setSatsNumber(e.target.value)} className="mt-1 block w-full input" />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Institution Name</label>
                        <input type="text" required value={institutionName} onChange={e => setInstitutionName(e.target.value)} className="mt-1 block w-full input" />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Expected Graduation Year</label>
                        <input type="number" required placeholder="YYYY" value={graduationYear} onChange={e => setGraduationYear(e.target.value)} className="mt-1 block w-full input" />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Password</label>
                        <input type="password" required value={password} onChange={e => setPassword(e.target.value)} className="mt-1 block w-full input" />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Confirm Password</label>
                        <input type="password" required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="mt-1 block w-full input" />
                    </div>

                    {error && <p className="text-sm text-red-500">{error}</p>}

                    <div>
                        <button type="submit" className="w-full px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700">
                            Sign Up
                        </button>
                    </div>
                </form>
                 <p className="text-sm text-center text-slate-600 dark:text-slate-400">
                    Already have an account?{' '}
                    <button onClick={onSwitchToLogin} className="font-medium text-blue-600 hover:text-blue-500">
                        Sign In
                    </button>
                </p>
            </div>
            <style>{`.input { background-color: white; color: black; border: 1px solid #cbd5e1; border-radius: 0.375rem; padding: 0.5rem 0.75rem; width: 100%; } .dark .input { background-color: #334155; color: #e2e8f0; border-color: #475569; }`}</style>
        </div>
    );
};

export default SignUp;