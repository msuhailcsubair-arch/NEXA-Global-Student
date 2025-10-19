import React, { useState } from 'react';
import Login from './components/Login';
import SignUp from './components/SignUp';
import StudentPortal from './components/StudentPortal';
import Header from './components/Header';
import SettingsPage from './components/SettingsPage';
import { Institution, Student, User, InstitutionType } from './types';
import { v4 as uuidv4 } from 'uuid';
import AdminDashboard from './components/AdminDashboard';


// Mock Data
const DUMMY_INSTITUTIONS: Institution[] = [
    { id: 'inst1', name: 'Metropolis University', type: InstitutionType.University, description: 'A leading institution in urban studies and technology.' },
    { id: 'inst2', name: 'Starfleet Academy', type: InstitutionType.Academy, description: 'Training the next generation of explorers and leaders.' },
];

const DUMMY_STUDENTS: Student[] = [
    {
        id: 'stud1',
        institutionId: 'inst1',
        name: 'Alice Johnson',
        studentIdNumber: 'MU-12345',
        satsNumber: '12345678',
        course: 'Computer Science',
        graduationYear: 2025,
        dateOfBirth: '2002-08-15',
        contactEmail: 'alice.j@metropolis.edu',
        bio: 'Aspiring software engineer with a passion for AI and machine learning. Enjoys hackathons and open-source contributions.',
        progress: 75,
        interests: ['Artificial Intelligence', 'Web Development', 'Chess'],
        weaknesses: ['Public Speaking', 'Time Management'],
        educationalHistory: [
            { degree: 'High School Diploma', school: 'Metropolis High', year: '2020' },
        ],
        experience: [
            { title: 'Intern', company: 'TechCorp', duration: 'Summer 2023', description: 'Worked on the frontend of a new web application.' },
        ],
        achievements: [
            { title: 'Dean\'s List', year: '2022', description: 'Achieved a GPA of 3.8.' },
        ],
        documents: [
            { name: 'Transcript_2023.pdf', type: 'pdf', url: '#' },
        ],
    },
     {
        id: 'stud2',
        institutionId: 'inst2',
        name: 'James Kirk',
        studentIdNumber: 'SA-00001',
        satsNumber: '87654321',
        course: 'Command Track',
        graduationYear: 2020, // This account will be expired
        dateOfBirth: '2233-03-22',
        contactEmail: 'j.kirk@starfleet.academy',
        bio: 'Natural leader, quick thinker, and not afraid to take risks. Aims to be a starship captain.',
        progress: 90,
        interests: ['Exploration', 'Diplomacy', 'Antique Cars'],
        weaknesses: ['Following regulations strictly', 'Kobayashi Maru test'],
        educationalHistory: [
             { degree: 'Primary Education', school: 'Riverside, Iowa', year: '2245' },
        ],
        experience: [
            { title: 'Cadet First Class', company: 'USS Enterprise', duration: 'Stardate 41153.7', description: 'Served with distinction during a training cruise.' },
        ],
        achievements: [
             { title: 'Commendation for Original Thinking', year: '2258', description: 'For beating the Kobayashi Maru scenario.' },
        ],
        documents: [
            { name: 'Performance_Review.pdf', type: 'pdf', url: '#' },
        ],
    }
];

const ADMIN_USER: User = { username: 'MSCS', password: 'Mscs_Texa', role: 'admin' };

// Initial users including pre-registered students
const INITIAL_USERS: User[] = [
  { username: 'MU-12345', password: 'password123', role: 'student', studentId: 'stud1' },
  { username: 'SA-00001', password: 'password123', role: 'student', studentId: 'stud2' },
];


const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isSettingsPageOpen, setIsSettingsPageOpen] = useState(false);
  const [view, setView] = useState<'login' | 'signup'>('login');

  const [users, setUsers] = useState<User[]>([ADMIN_USER, ...INITIAL_USERS]);
  const [allStudents, setAllStudents] = useState<Student[]>(DUMMY_STUDENTS);
  const [allInstitutions, setAllInstitutions] = useState<Institution[]>(DUMMY_INSTITUTIONS);


  const handleLogin = (username: string, password: string): { success: boolean, reason?: string } => {
    // Check for hardcoded admin user first
    if (username === ADMIN_USER.username && password === ADMIN_USER.password) {
        setCurrentUser(ADMIN_USER);
        return { success: true };
    }

    const user = users.find(u => u.username === username && u.password === password);
    if (user && user.role === 'student') {
      const student = allStudents.find(s => s.id === user.studentId);
      if (student) {
        const currentYear = new Date().getFullYear();
        if (currentYear > student.graduationYear + 3) {
          return { success: false, reason: 'expired' };
        }
      }
      setCurrentUser(user);
      return { success: true };
    }
    return { success: false, reason: 'invalid' };
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsSettingsPageOpen(false);
    setView('login');
  };
  
  const handleAddStudent = (studentData: Omit<Student, 'id'>) => {
    const newStudentId = uuidv4();
    const newStudent: Student = { ...studentData, id: newStudentId };
    setAllStudents(prev => [...prev, newStudent]);

    // Create a corresponding user account for the student
    const newUser: User = {
        username: newStudent.studentIdNumber,
        password: 'password123', // Default password for new students
        role: 'student',
        studentId: newStudentId
    };
    setUsers(prev => [...prev, newUser]);
  };

  const handleUpdateStudent = (updatedStudent: Student) => {
    setAllStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
  };
  
  const handleDeleteStudent = (studentId: string) => {
    const studentToDelete = allStudents.find(s => s.id === studentId);
    if (!studentToDelete) return;
    
    const updatedStudents = allStudents.filter(s => s.id !== studentId);
    setAllStudents(updatedStudents);
    setUsers(prev => prev.filter(u => u.studentId !== studentId));
    
    // Check if the institution is now empty
    const remainingStudents = updatedStudents.filter(s => s.institutionId === studentToDelete.institutionId);
    if (remainingStudents.length === 0) {
        setAllInstitutions(prev => prev.filter(i => i.id !== studentToDelete.institutionId));
    }
  };
  
  const handleAddInstitution = (name: string): string => {
    const newInstitution: Institution = {
        id: uuidv4(),
        name,
        type: InstitutionType.University, // Default type
        description: `A newly added institution.` // Default description
    };
    setAllInstitutions(prev => [...prev, newInstitution]);
    return newInstitution.id;
  };
  
  const handleSignUp = (
    newUser: Omit<User, 'studentId'>,
    studentDetails: { name: string; institutionName: string; satsNumber: string; studentIdNumber: string; graduationYear: number; }
  ): boolean => {
    if (users.some(u => u.username.toLowerCase() === newUser.username.toLowerCase())) {
        return false; // User already exists
    }

    let institution = allInstitutions.find(i => i.name.toLowerCase() === studentDetails.institutionName.toLowerCase());
    let institutionId: string;

    if (!institution) {
        institutionId = handleAddInstitution(studentDetails.institutionName);
    } else {
        institutionId = institution.id;
    }

    const newStudentId = uuidv4();
    const newStudent: Student = {
        id: newStudentId,
        institutionId: institutionId,
        name: studentDetails.name,
        studentIdNumber: studentDetails.studentIdNumber,
        satsNumber: studentDetails.satsNumber,
        graduationYear: studentDetails.graduationYear,
        course: 'Not specified',
        dateOfBirth: '',
        contactEmail: '',
        bio: '',
        progress: 0,
        interests: [],
        weaknesses: [],
        educationalHistory: [],
        experience: [],
        achievements: [],
        documents: [],
    };
    
    setAllStudents(prev => [...prev, newStudent]);

    const newUserAccount: User = {
        ...newUser,
        studentId: newStudentId
    };
    
    setUsers(prev => [...prev, newUserAccount]);
    setCurrentUser(newUserAccount);
    return true;
  };

  if (!currentUser) {
    if (view === 'login') {
      return <Login onLogin={handleLogin} onSwitchToSignUp={() => setView('signup')} />;
    } else {
      return <SignUp onSignup={handleSignUp} onSwitchToLogin={() => setView('login')} />;
    }
  }
  
  const renderContent = () => {
    if (isSettingsPageOpen) {
      return <SettingsPage onClose={() => setIsSettingsPageOpen(false)} onLogout={handleLogout} />;
    }
    
    if (currentUser.role === 'admin') {
      return (
        <AdminDashboard 
          institutions={allInstitutions}
          students={allStudents}
          onAddStudent={handleAddStudent}
          onUpdateStudent={handleUpdateStudent}
          onDeleteStudent={handleDeleteStudent}
          onAddInstitution={handleAddInstitution}
        />
      );
    }
    
    if (currentUser.role === 'student') {
      const loggedInStudent = allStudents.find(s => s.id === currentUser.studentId);
      const institution = loggedInStudent
        ? allInstitutions.find(i => i.id === loggedInStudent.institutionId)
        : null;
        
      if (loggedInStudent) {
        return <StudentPortal student={loggedInStudent} institution={institution || null} />;
      }
    }

    return <div>Error: Could not determine view.</div>;
  }
  
  const loggedInStudent = currentUser.role === 'student' ? allStudents.find(s => s.id === currentUser.studentId) : null;

  return (
    <div className="bg-blue-50 dark:bg-slate-900 min-h-screen font-sans">
        <Header 
          user={currentUser} 
          onLogout={handleLogout} 
          studentName={loggedInStudent?.name}
          onSettingsClick={() => setIsSettingsPageOpen(true)}
        />
        {renderContent()}
    </div>
  );
};

export default App;