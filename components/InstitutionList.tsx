import React from 'react';
import { Institution } from '../types';

interface InstitutionListProps {
  institutions: Institution[];
  onSelectInstitution: (institution: Institution) => void;
  selectedInstitutionId?: string | null;
}

const InstitutionList: React.FC<InstitutionListProps> = ({ institutions, onSelectInstitution, selectedInstitutionId }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <ul className="divide-y divide-slate-200">
        {institutions.map(institution => (
          <li
            key={institution.id}
            onClick={() => onSelectInstitution(institution)}
            className={`p-4 cursor-pointer transition-colors duration-150 hover:bg-blue-50 ${selectedInstitutionId === institution.id ? 'bg-blue-100 border-l-4 border-blue-500' : 'border-l-4 border-transparent'}`}
          >
            <p className="font-semibold text-slate-800">{institution.name}</p>
            <p className="text-sm text-slate-500">{institution.type}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InstitutionList;