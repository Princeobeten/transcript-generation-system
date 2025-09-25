// Mock user data
export interface User {
  id: string;
  email: string;
  password: string; // In a real app, this would be hashed
  role: 'student' | 'faculty' | 'admin';
  name: string;
  studentId?: string; // Only for students
  department?: string;
}

export const users: User[] = [
  {
    id: '1',
    email: 'student@bsu.edu.ng',
    password: 'password123', // In a real app, this would be hashed
    role: 'student',
    name: 'John Doe',
    studentId: 'BSU/CMP/19/1001',
    department: 'Computer Science'
  },
  {
    id: '2',
    email: 'student2@bsu.edu.ng',
    password: 'password123',
    role: 'student',
    name: 'Jane Smith',
    studentId: 'BSU/CMP/19/1002',
    department: 'Computer Science'
  },
  {
    id: '3',
    email: 'faculty@bsu.edu.ng',
    password: 'password123',
    role: 'faculty',
    name: 'Dr. Robert Johnson',
    department: 'Computer Science'
  },
  {
    id: '4',
    email: 'admin@bsu.edu.ng',
    password: 'password123',
    role: 'admin',
    name: 'Admin User'
  }
];

export default users;
