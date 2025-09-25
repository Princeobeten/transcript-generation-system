// Mock course data
export interface Course {
  id: string;
  code: string;
  title: string;
  creditHours: number;
  semester: 'First' | 'Second';
  level: number; // 100, 200, 300, 400
}

export const courses: Course[] = [
  {
    id: '1',
    code: 'CMP101',
    title: 'Introduction to Computer Science',
    creditHours: 3,
    semester: 'First',
    level: 100
  },
  {
    id: '2',
    code: 'CMP102',
    title: 'Problem Solving with Computers',
    creditHours: 3,
    semester: 'Second',
    level: 100
  },
  {
    id: '3',
    code: 'MTH101',
    title: 'Elementary Mathematics I',
    creditHours: 3,
    semester: 'First',
    level: 100
  },
  {
    id: '4',
    code: 'MTH102',
    title: 'Elementary Mathematics II',
    creditHours: 3,
    semester: 'Second',
    level: 100
  },
  {
    id: '5',
    code: 'CMP201',
    title: 'Computer Programming I',
    creditHours: 3,
    semester: 'First',
    level: 200
  },
  {
    id: '6',
    code: 'CMP202',
    title: 'Computer Programming II',
    creditHours: 3,
    semester: 'Second',
    level: 200
  },
  {
    id: '7',
    code: 'CMP301',
    title: 'Data Structures and Algorithms',
    creditHours: 3,
    semester: 'First',
    level: 300
  },
  {
    id: '8',
    code: 'CMP302',
    title: 'Database Management Systems',
    creditHours: 3,
    semester: 'Second',
    level: 300
  },
  {
    id: '9',
    code: 'CMP401',
    title: 'Software Engineering',
    creditHours: 3,
    semester: 'First',
    level: 400
  },
  {
    id: '10',
    code: 'CMP402',
    title: 'Project',
    creditHours: 6,
    semester: 'Second',
    level: 400
  }
];

export default courses;
