import React from 'react';
import { Student } from '../types';
import { PencilIcon, TrashIcon, UserPlusIcon } from './icons';

interface StudentListProps {
    students: Student[];
    onAdd: () => void;
    onEdit: (student: Student) => void;
    onDelete: (student: Student) => void;
}

const StudentList: React.FC<StudentListProps> = ({ students, onAdd, onEdit, onDelete }) => {
    return (
        <div className="bg-white rounded-lg shadow-sm">
            <div className="p-4 border-b border-slate-200 flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-800">
                    Students ({students.length})
                </h3>
                <button 
                    onClick={onAdd}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                >
                    <UserPlusIcon className="w-4 h-4" />
                    Add Student
                </button>
            </div>

            {students.length === 0 ? (
                <div className="p-6 text-center">
                    <p className="text-slate-500">No students found.</p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-full">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="p-4 text-sm font-semibold text-slate-600">Name</th>
                                <th className="p-4 text-sm font-semibold text-slate-600">ID</th>
                                <th className="p-4 text-sm font-semibold text-slate-600">Course</th>
                                <th className="p-4 text-sm font-semibold text-slate-600">Progress</th>
                                <th className="p-4 text-sm font-semibold text-slate-600 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {students.map(student => (
                                <tr key={student.id} className="hover:bg-blue-50 transition-colors">
                                    <td className="p-4 font-medium text-slate-800">{student.name}</td>
                                    <td className="p-4 text-slate-500">{student.studentIdNumber}</td>
                                    <td className="p-4 text-slate-500">{student.course}</td>
                                    <td className="p-4 text-slate-500">{student.progress}%</td>
                                    <td className="p-4 text-right">
                                        <div className="flex justify-end items-center gap-2">
                                            <button onClick={() => onEdit(student)} className="p-1.5 text-slate-500 hover:text-blue-600 transition-colors" aria-label={`Edit ${student.name}`}>
                                                <PencilIcon className="w-5 h-5" />
                                            </button>
                                            <button onClick={() => onDelete(student)} className="p-1.5 text-slate-500 hover:text-red-600 transition-colors" aria-label={`Delete ${student.name}`}>
                                                <TrashIcon className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default StudentList;