// Mock transcript data
import { Grade } from './grades';
import { Course } from './courses';

export interface TranscriptCourse extends Grade {
  courseDetails: Course;
}

export interface Transcript {
  id: string;
  studentId: string;
  courses: TranscriptCourse[];
  generatedAt: string;
  verificationId: string;
  cgpa: number;
}

// This is just a placeholder. In the actual implementation,
// transcripts will be generated dynamically from grades and courses
export const transcripts: Transcript[] = [
  {
    id: '1',
    studentId: 'BSU/CMP/19/1001',
    courses: [], // Will be populated dynamically
    generatedAt: new Date().toISOString(),
    verificationId: 'BSUTRANS-2023-001',
    cgpa: 4.75
  },
  {
    id: '2',
    studentId: 'BSU/CMP/19/1002',
    courses: [], // Will be populated dynamically
    generatedAt: new Date().toISOString(),
    verificationId: 'BSUTRANS-2023-002',
    cgpa: 5.0
  }
];

export default transcripts;
