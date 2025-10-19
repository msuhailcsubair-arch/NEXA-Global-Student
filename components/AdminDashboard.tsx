import React, { useState, useMemo, useEffect } from 'react';
import { Institution, Student, AICommand, InstitutionType } from '../types';
import InstitutionList from './InstitutionList';
import StudentList from './StudentList';
import StudentForm from './StudentForm';
import DeleteConfirmationModal from './DeleteConfirmationModal';
import AICommandBar from './AICommandBar';
import { processAdminCommand, generateStudentSummary } from '../services/geminiService';

interface AdminDashboardProps {
  institutions: Institution[];
  students: Student[];
  onAddStudent: (student: Omit<Student, 'id'>) => void;
  onUpdateStudent: (student: Student) => void;
  onDeleteStudent: (studentId: string) => void;
  onAddInstitution: (name: string) => string;
}

const ALL_INSTITUTIONS_ID = 'all-institutions-view';
const allInstitutionsOption: Institution = {
    id: ALL_INSTITUTIONS_ID,
    name: 'All Institutions',
    type: InstitutionType.School, // A default type for display consistency
    description: 'View students from all registered institutions.',
};


const AdminDashboard: React.FC<AdminDashboardProps> = ({ institutions, students, onAddStudent, onUpdateStudent, onDeleteStudent, onAddInstitution }) => {
  const [selectedInstitution, setSelectedInstitution] = useState<Institution | null>(allInstitutionsOption);
  
  // Student modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingStudent, setDeletingStudent] = useState<Student | null>(null);

  // AI assistant states
  const [aiIsLoading, setAiIsLoading] = useState(false);
  const [aiMessage, setAiMessage] = useState<string | null>(null);
  const [studentFilter, setStudentFilter] = useState<((s: Student) => boolean) | null>(null);

  useEffect(() => {
    // If the currently selected institution is no longer in the list (e.g., deleted),
    // reset the view to "All Institutions" to prevent an inconsistent state.
    if (selectedInstitution && selectedInstitution.id !== ALL_INSTITUTIONS_ID) {
      const institutionExists = institutions.some(inst => inst.id === selectedInstitution.id);
      if (!institutionExists) {
        setSelectedInstitution(allInstitutionsOption);
      }
    }
  }, [institutions, selectedInstitution]);

  const institutionsWithAll = [allInstitutionsOption, ...institutions];

  const handleSelectInstitution = (institution: Institution) => {
    setSelectedInstitution(institution);
    setStudentFilter(null); // Reset filter when changing institution
    setAiMessage(null);
  };

  const handleAdd = () => {
    setEditingStudent(null);
    setIsFormOpen(true);
  };

  const handleEdit = (student: Student) => {
    setEditingStudent(student);
    setIsFormOpen(true);
  };

  const handleDeleteRequest = (student: Student) => {
    setDeletingStudent(student);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deletingStudent) {
      onDeleteStudent(deletingStudent.id);
      setIsDeleteModalOpen(false);
      setDeletingStudent(null);
    }
  };

  const handleSaveStudent = ({ studentData, newInstitutionName }: { studentData: Omit<Student, 'id'> | Student, newInstitutionName?: string }) => {
    let finalStudentData = { ...studentData };

    if (newInstitutionName) {
        const newId = onAddInstitution(newInstitutionName);
        finalStudentData.institutionId = newId;
    }

    if ('id' in finalStudentData) {
        onUpdateStudent(finalStudentData as Student);
    } else {
        onAddStudent(finalStudentData as Omit<Student, 'id'>);
    }

    setIsFormOpen(false);
    setEditingStudent(null);
  };

  const handleAICommand = async (command: string) => {
      setAiIsLoading(true);
      setAiMessage('Assistant is thinking...');
      setStudentFilter(null);

      const relevantStudents = selectedInstitution?.id === ALL_INSTITUTIONS_ID
        ? students
        : students.filter(s => s.institutionId === selectedInstitution?.id);
        
      const result = await processAdminCommand(command, relevantStudents, institutions);
      
      if(result.action === 'filter_students') {
          const params = result.params || {};
          setStudentFilter(() => (student: Student) => {
              let match = true;
              if (params.course) match &&= student.course.toLowerCase().includes(params.course.toLowerCase());
              if (params.progress_gt) match &&= student.progress > params.progress_gt;
              if (params.progress_lt) match &&= student.progress < params.progress_lt;
              if (params.interest) match &&= student.interests.some(i => i.toLowerCase().includes(params.interest.toLowerCase()));
              if (params.institutionName) {
                  const inst = institutions.find(i => i.name.toLowerCase().includes(params.institutionName.toLowerCase()));
                  if (inst) {
                    match &&= student.institutionId === inst.id;
                  } else {
                    match = false; // no institution found with that name
                  }
              }
              return match;
          });
          setAiMessage(`Filter applied based on your command: "${command}"`);
      } else if (result.action === 'summarize_student' || result.action === 'find_student') {
           const studentName = result.params?.studentName;
           if (studentName) {
               const student = students.find(s => s.name.toLowerCase().includes(studentName.toLowerCase()));
               if(student) {
                   const summary = await generateStudentSummary(student);
                   setAiMessage(summary);
               } else {
                   setAiMessage(`Could not find a student named "${studentName}".`);
               }
           } else {
                setAiMessage(`I could not determine the student's name from your command.`);
           }
      } else {
          setAiMessage(result.params?.reason || "I couldn't understand that command. Please try again.");
      }
      setAiIsLoading(false);
  };
  
  const displayedStudents = useMemo(() => {
    const baseStudentList = selectedInstitution?.id === ALL_INSTITUTIONS_ID
      ? students
      : students.filter(s => s.institutionId === selectedInstitution?.id);

    return studentFilter ? baseStudentList.filter(studentFilter) : baseStudentList;
  }, [selectedInstitution, students, studentFilter]);

  return (
    <>
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 h-full">
          <div className="md:col-span-1 lg:col-span-1">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Institutions</h2>
            <InstitutionList
              institutions={institutionsWithAll}
              onSelectInstitution={handleSelectInstitution}
              selectedInstitutionId={selectedInstitution?.id}
            />
          </div>
          <div className="md:col-span-2 lg:col-span-3 space-y-6">
             {selectedInstitution ? (
                <>
                  <AICommandBar onCommand={handleAICommand} isLoading={aiIsLoading} />
                  {aiMessage && (
                      <div className="p-4 bg-blue-100 border border-blue-200 rounded-lg text-sm text-blue-800">
                          <p><strong>AI Assistant:</strong> {aiMessage}</p>
                      </div>
                  )}
                  <StudentList 
                    students={displayedStudents}
                    onAdd={handleAdd}
                    onEdit={handleEdit}
                    onDelete={handleDeleteRequest}
                  />
                </>
            ) : (
                <div className="flex items-center justify-center h-full bg-white rounded-lg p-6">
                    <p className="text-slate-500">Select an institution to see details.</p>
                </div>
            )}
          </div>
        </div>
      </div>
      <StudentForm 
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSave={handleSaveStudent}
        studentToEdit={editingStudent}
        institutions={institutions}
        defaultInstitutionId={selectedInstitution?.id === ALL_INSTITUTIONS_ID ? institutions[0]?.id : selectedInstitution?.id}
      />
      <DeleteConfirmationModal 
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Student"
        message={`Are you sure you want to delete ${deletingStudent?.name}? This action cannot be undone.`}
      />
    </>
  );
};

export default AdminDashboard;