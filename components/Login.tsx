import React, { useState } from 'react';

interface LoginProps {
  onLogin: (username: string, password: string) => { success: boolean, reason?: string };
  onSwitchToSignUp: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onSwitchToSignUp }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const result = onLogin(username, password);
    if (!result.success) {
      if (result.reason === 'expired') {
        setError('This account has expired as it has been more than 3 years since graduation.');
      } else {
        setError('Invalid username or password.');
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-blue-50 dark:bg-slate-900 p-4">
      <div className="w-full max-w-sm p-8 space-y-6 bg-white dark:bg-slate-800 rounded-lg shadow-lg animate-fade-in-up">
        <div>
          <h2 className="text-3xl font-extrabold text-center text-slate-900 dark:text-slate-100">
            Sign in to NEXA
          </h2>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="username" className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Username / Register Number
            </label>
            <input
              id="username"
              name="username"
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-slate-900 dark:text-slate-100"
            />
          </div>
          
          <div>
            <label htmlFor="password" className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-slate-900 dark:text-slate-100"
            />
          </div>
          
          {error && <p className="text-sm text-red-500">{error}</p>}

          <div>
            <button
              type="submit"
              className="w-full px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              Sign In
            </button>
          </div>
        </form>
        <p className="text-sm text-center text-slate-600 dark:text-slate-400">
          Don't have an account?{' '}
          <button onClick={onSwitchToSignUp} className="font-medium text-blue-600 hover:text-blue-500">
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;