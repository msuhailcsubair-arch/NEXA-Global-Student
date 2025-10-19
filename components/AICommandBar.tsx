import React, { useState } from 'react';

interface AICommandBarProps {
    onCommand: (command: string) => void;
    isLoading: boolean;
}

const AICommandBar: React.FC<AICommandBarProps> = ({ onCommand, isLoading }) => {
    const [command, setCommand] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!command.trim() || isLoading) return;
        onCommand(command);
        setCommand('');
    }

    return (
        <div className="bg-white rounded-lg shadow-sm p-4">
            <form onSubmit={handleSubmit} className="flex gap-4 items-center">
                <input 
                    type="text"
                    value={command}
                    onChange={(e) => setCommand(e.target.value)}
                    placeholder='Ask the AI assistant... (e.g., "show cs students with progress > 80")'
                    disabled={isLoading}
                    className="flex-grow px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-slate-900"
                />
                <button
                    type="submit"
                    disabled={isLoading}
                    className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors"
                >
                    {isLoading ? 'Processing...' : 'Submit'}
                </button>
            </form>
        </div>
    );
};

export default AICommandBar;