export enum InstitutionType {
  University = 'University',
  College = 'College',
  Academy = 'Academy',
  Institute = 'Institute',
  School = 'School',
}

export interface Institution {
  id: string;
  name: string;
  type: InstitutionType;
  description: string;
}

export interface EducationalRecord {
  degree: string;
  school: string;
  year: string;
}

export interface ExperienceRecord {
  title: string;
  company: string;
  duration: string;
  description: string;
}

export interface AchievementRecord {
  title: string;
  year: string;
  description: string;
}

export interface DocumentRecord {
  name: string;
  type: 'pdf' | 'doc' | 'img';
  url: string;
}

export interface Student {
  id: string;
  institutionId: string;
  name: string;
  studentIdNumber: string;
  course: string;
  graduationYear: number;
  dateOfBirth: string;
  contactEmail: string;
  bio: string;
  progress: number;
  interests: string[];
  weaknesses: string[];
  educationalHistory: EducationalRecord[];
  experience: ExperienceRecord[];
  achievements: AchievementRecord[];
  documents: DocumentRecord[];
  satsNumber?: string;
}

export interface User {
  username: string; // For students, this is their studentIdNumber
  password: string;
  role: 'admin' | 'student';
  // Link to the student object if the user is a student
  studentId?: string;
}

// Fix: Added AICommand interface to be used by the admin dashboard's AI features.
export interface AICommand {
  action: 'filter_students' | 'summarize_student' | 'find_student' | 'unknown';
  params?: {
    course?: string;
    progress_gt?: number;
    progress_lt?: number;
    interest?: string;
    institutionName?: string;
    studentName?: string;
    reason?: string;
  };
}