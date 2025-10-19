import React, { useState, useEffect, useRef } from 'react';
import { Student, Institution } from '../types';
import { ChevronUpDownIcon, PlusCircleIcon, GoogleIcon } from './icons';

// A custom hook to detect clicks outside a component
const useOutsideAlerter = (ref: React.RefObject<HTMLDivElement>, callback: () => void) => {
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                callback();
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [ref, callback]);
}


interface InstitutionAutocompleteProps {
    institutions: Institution[];
    value: string; // institutionId
    onChange: (institutionId: string) => void;
    onSelectNew: (institutionName: string) => void;
}

const InstitutionAutocomplete: React.FC<InstitutionAutocompleteProps> = ({ institutions, value, onChange, onSelectNew }) => {
    const [query, setQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);
    useOutsideAlerter(wrapperRef, () => setIsOpen(false));

    useEffect(() => {
        const selected = institutions.find(inst => inst.id === value);
        setQuery(selected ? selected.name : '');
    }, [value, institutions]);

    const filteredInstitutions = query === ''
        ? institutions
        : institutions.filter(inst =>
            inst.name.toLowerCase().replace(/\s+/g, '').includes(query.toLowerCase().replace(/\s+/g, ''))
        );
    
    const showCreateOption = query.length > 0 && !institutions.some(inst => inst.name.toLowerCase() === query.toLowerCase());

    const handleSelect = (institutionId: string) => {
        onChange(institutionId);
        const selected = institutions.find(inst => inst.id === institutionId);
        setQuery(selected?.name || '');
        setIsOpen(false);
    };
    
    const handleCreate = () => {
        onSelectNew(query);
        setIsOpen(false);
    }
    
    const openGoogleSearch = (e: React.MouseEvent, name: string) => {
        e.stopPropagation();
        window.open(`https://www.google.com/search?q=${encodeURIComponent(name)}`, '_blank');
    }

    return (
        <div className="relative" ref={wrapperRef}>
            <div className="relative">
                <input
                    type="text"
                    className="w-full input pr-10"
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        onChange(''); // Clear selection when typing
                    }}
                    onFocus={() => setIsOpen(true)}
                    placeholder="Type to search or create..."
                />
                <button
                    type="button"
                    className="absolute inset-y-0 right-0 flex items-center pr-2"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <ChevronUpDownIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </button>
            </div>
            {isOpen && (
                 <ul className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white dark:bg-slate-700 py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
                    {filteredInstitutions.map(inst => (
                         <li key={inst.id} onClick={() => handleSelect(inst.id)} className="group text-gray-900 dark:text-gray-200 relative cursor-default select-none py-2 pl-3 pr-9 hover:bg-blue-100 dark:hover:bg-blue-900">
                            <span className="block truncate">{inst.name}</span>
                            <span onClick={(e) => openGoogleSearch(e, inst.name)} className="absolute inset-y-0 right-0 flex items-center pr-2 text-slate-400 group-hover:text-blue-600">
                                <GoogleIcon className="w-4 h-4" />
                            </span>
                        </li>
                    ))}
                    {showCreateOption && (
                        <li onClick={handleCreate} className="group text-gray-900 dark:text-gray-200 relative cursor-default select-none py-2 pl-3 pr-9 hover:bg-blue-100 dark:hover:bg-blue-900">
                           <div className="flex items-center gap-2">
                             <PlusCircleIcon className="w-5 h-5 text-blue-500" />
                             <span className="block truncate font-semibold">Create "{query}"</span>
                             <span onClick={(e) => openGoogleSearch(e, query)} className="absolute inset-y-0 right-0 flex items-center pr-2 text-slate-400 group-hover:text-blue-600">
                                <GoogleIcon className="w-4 h-4" />
                             </span>
                           </div>
                        </li>
                    )}
                 </ul>
            )}
        </div>
    );
};


interface StudentFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: { studentData: Omit<Student, 'id'> | Student, newInstitutionName?: string }) => void;
  studentToEdit?: Student | null;
  institutions: Institution[];
  defaultInstitutionId?: string;
}

const StudentForm: React.FC<StudentFormProps> = ({ isOpen, onClose, onSave, studentToEdit, institutions, defaultInstitutionId }) => {
  const [newInstitutionName, setNewInstitutionName] = useState<string | undefined>(undefined);
  const getInitialFormData = (): Omit<Student, 'id'> => ({
    name: '',
    studentIdNumber: '',
    institutionId: defaultInstitutionId || '',
    course: '',
    graduationYear: new Date().getFullYear(),
    dateOfBirth: '',
    contactEmail: '',
    satsNumber: '',
    bio: '',
    progress: 0,
    interests: [],
    weaknesses: [],
    educationalHistory: [],
    experience: [],
    achievements: [],
    documents: [],
  });

  const [formData, setFormData] = useState<Omit<Student, 'id'>>(getInitialFormData());

  useEffect(() => {
    if (studentToEdit) {
      setFormData(studentToEdit);
      setNewInstitutionName(undefined);
    } else {
      setFormData({
        ...getInitialFormData(),
        institutionId: defaultInstitutionId || institutions[0]?.id || '',
      });
      setNewInstitutionName(undefined);
    }
  }, [studentToEdit, isOpen, defaultInstitutionId, institutions]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if ((e.target as HTMLInputElement).type === 'number') {
        setFormData(prev => ({ ...prev, [name]: parseInt(value, 10) || 0 }));
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  };
  
  const handleInstitutionChange = (id: string) => {
      setFormData(prev => ({ ...prev, institutionId: id }));
      setNewInstitutionName(undefined);
  }
  
  const handleNewInstitution = (name: string) => {
      setFormData(prev => ({...prev, institutionId: ''}));
      setNewInstitutionName(name);
  }
  
  const handleTagChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'interests' | 'weaknesses') => {
      const { value } = e.target;
      setFormData(prev => ({ ...prev, [field]: value.split(',').map(s => s.trim()) }));
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.institutionId && !newInstitutionName) {
        alert("Please select or create an institution.");
        return;
    }
    onSave({ studentData: formData, newInstitutionName });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-2xl animate-fade-in-up">
        <form onSubmit={handleSubmit}>
            <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                    {studentToEdit ? 'Edit Student' : 'Add New Student'}
                </h2>
            </div>
            <div className="p-6 max-h-[70vh] overflow-y-auto space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
                        <input name="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full input"/>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Register Number / ID</label>
                        <input name="studentIdNumber" value={formData.studentIdNumber} onChange={handleChange} required className="mt-1 block w-full input"/>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Institution</label>
                        <InstitutionAutocomplete 
                            institutions={institutions}
                            value={formData.institutionId}
                            onChange={handleInstitutionChange}
                            onSelectNew={handleNewInstitution}
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Course</label>
                        <input name="course" value={formData.course} onChange={handleChange} className="mt-1 block w-full input"/>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Graduation Year</label>
                        <input type="number" name="graduationYear" value={formData.graduationYear} onChange={handleChange} required className="mt-1 block w-full input"/>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
                        <input type="email" name="contactEmail" value={formData.contactEmail} onChange={handleChange} className="mt-1 block w-full input"/>
                    </div>
                     <div>
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Date of Birth</label>
                        <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} className="mt-1 block w-full input"/>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">SATS Number</label>
                        <input name="satsNumber" value={formData.satsNumber || ''} onChange={handleChange} className="mt-1 block w-full input"/>
                    </div>
                </div>
                 <div>
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Progress (%)</label>
                    <input type="number" name="progress" value={formData.progress} onChange={handleChange} min="0" max="100" className="mt-1 block w-full input"/>
                </div>
                <div>
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Interests (comma-separated)</label>
                    <input name="interests" value={formData.interests.join(', ')} onChange={(e) => handleTagChange(e, 'interests')} className="mt-1 block w-full input"/>
                </div>
                 <div>
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Areas for Improvement (comma-separated)</label>
                    <input name="weaknesses" value={formData.weaknesses.join(', ')} onChange={(e) => handleTagChange(e, 'weaknesses')} className="mt-1 block w-full input"/>
                </div>

            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-700/50 flex justify-end gap-4 rounded-b-lg">
              <button type="button" onClick={onClose} className="px-4 py-2 rounded-md text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-200 dark:bg-slate-600 hover:bg-slate-300 dark:hover:bg-slate-500">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
                Save
              </button>
            </div>
        </form>
      </div>
       <style>{`.input { background-color: white; color: black; border: 1px solid #cbd5e1; border-radius: 0.375rem; padding: 0.5rem 0.75rem; width: 100%; } .dark .input { background-color: #334155; color: #e2e8f0; border-color: #475569; }`}</style>
    </div>
  );
};

export default StudentForm;