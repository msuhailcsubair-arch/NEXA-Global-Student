import React from 'react';
import { Institution } from '../types';

interface InstitutionDisplayProps {
  institution: Institution;
}

const InstitutionDisplay: React.FC<InstitutionDisplayProps> = ({ institution }) => {
  return (
    <div className="bg-white dark:bg-slate-800/50 p-6 rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold">{institution.name}</h2>
      <p className="text-slate-500 mt-1">{institution.type}</p>
      <p className="mt-4">{institution.description}</p>
    </div>
  );
};

export default InstitutionDisplay;
