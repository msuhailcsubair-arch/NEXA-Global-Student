import React from 'react';
import { Institution } from '../types';

interface InstitutionDetailProps {
  institution: Institution;
}

const InstitutionDetail: React.FC<InstitutionDetailProps> = ({ institution }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-3xl font-bold text-slate-900">{institution.name}</h2>
        <p className="text-blue-600 mt-1">{institution.type}</p>
        <p className="mt-4 text-slate-600">{institution.description}</p>
      </div>
    </div>
  );
};

export default InstitutionDetail;