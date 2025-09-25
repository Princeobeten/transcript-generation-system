// Mock grade data
export interface Grade {
  id: string;
  studentId: string;
  courseId: string;
  score: number; // 0-100
  grade: string; // A, B, C, D, E, F
  gradePoint: number; // 5, 4, 3, 2, 1, 0
  academicYear: string; // e.g., "2022/2023"
  semester: 'First' | 'Second';
}

// Helper function to calculate grade and grade point from score
export const calculateGrade = (score: number): { grade: string; gradePoint: number } => {
  if (score >= 70) return { grade: 'A', gradePoint: 5 };
  if (score >= 60) return { grade: 'B', gradePoint: 4 };
  if (score >= 50) return { grade: 'C', gradePoint: 3 };
  if (score >= 45) return { grade: 'D', gradePoint: 2 };
  if (score >= 40) return { grade: 'E', gradePoint: 1 };
  return { grade: 'F', gradePoint: 0 };
};

export const grades: Grade[] = [
  // Student 1 - 100 Level
  {
    id: '1',
    studentId: 'BSU/CMP/19/1001',
    courseId: '1', // CMP101
    score: 85,
    grade: 'A',
    gradePoint: 5,
    academicYear: '2019/2020',
    semester: 'First'
  },
  {
    id: '2',
    studentId: 'BSU/CMP/19/1001',
    courseId: '2', // CMP102
    score: 72,
    grade: 'A',
    gradePoint: 5,
    academicYear: '2019/2020',
    semester: 'Second'
  },
  {
    id: '3',
    studentId: 'BSU/CMP/19/1001',
    courseId: '3', // MTH101
    score: 68,
    grade: 'B',
    gradePoint: 4,
    academicYear: '2019/2020',
    semester: 'First'
  },
  {
    id: '4',
    studentId: 'BSU/CMP/19/1001',
    courseId: '4', // MTH102
    score: 75,
    grade: 'A',
    gradePoint: 5,
    academicYear: '2019/2020',
    semester: 'Second'
  },
  
  // Student 1 - 200 Level
  {
    id: '5',
    studentId: 'BSU/CMP/19/1001',
    courseId: '5', // CMP201
    score: 78,
    grade: 'A',
    gradePoint: 5,
    academicYear: '2020/2021',
    semester: 'First'
  },
  {
    id: '6',
    studentId: 'BSU/CMP/19/1001',
    courseId: '6', // CMP202
    score: 65,
    grade: 'B',
    gradePoint: 4,
    academicYear: '2020/2021',
    semester: 'Second'
  },
  
  // Student 2 - 100 Level
  {
    id: '7',
    studentId: 'BSU/CMP/19/1002',
    courseId: '1', // CMP101
    score: 92,
    grade: 'A',
    gradePoint: 5,
    academicYear: '2019/2020',
    semester: 'First'
  },
  {
    id: '8',
    studentId: 'BSU/CMP/19/1002',
    courseId: '2', // CMP102
    score: 88,
    grade: 'A',
    gradePoint: 5,
    academicYear: '2019/2020',
    semester: 'Second'
  },
  {
    id: '9',
    studentId: 'BSU/CMP/19/1002',
    courseId: '3', // MTH101
    score: 76,
    grade: 'A',
    gradePoint: 5,
    academicYear: '2019/2020',
    semester: 'First'
  },
  {
    id: '10',
    studentId: 'BSU/CMP/19/1002',
    courseId: '4', // MTH102
    score: 82,
    grade: 'A',
    gradePoint: 5,
    academicYear: '2019/2020',
    semester: 'Second'
  }
];

export default grades;
