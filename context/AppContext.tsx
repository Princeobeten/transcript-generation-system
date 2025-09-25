'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, users, grades, courses, transcripts, Transcript, Grade, Course } from '../lib/mockData';

// Define the shape of our context
interface AppContextType {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  
  // Users
  allUsers: User[];
  
  // Grades
  allGrades: Grade[];
  submitGrade: (grade: Omit<Grade, 'id' | 'grade' | 'gradePoint'>) => Promise<{ success: boolean; message: string }>;
  getStudentGrades: (studentId: string) => Grade[];
  
  // Courses
  allCourses: Course[];
  
  // Transcripts
  allTranscripts: Transcript[];
  generateTranscript: (studentId: string) => Promise<{ success: boolean; transcript?: Transcript; message: string }>;
  getStudentTranscript: (studentId: string) => Transcript | null;
  verifyTranscript: (verificationId: string) => Promise<{ success: boolean; transcript?: Transcript; message: string }>;
  
  // Notifications
  showNotification: (message: string, type: 'success' | 'error' | 'info') => void;
}

// Create the context with a default value
const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider component
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // State
  const [user, setUser] = useState<User | null>(null);
  const [allUsers, setAllUsers] = useState<User[]>(users);
  const [allGrades, setAllGrades] = useState<Grade[]>(grades);
  const [allCourses] = useState<Course[]>(courses);
  const [allTranscripts, setAllTranscripts] = useState<Transcript[]>(transcripts);
  const [notifications, setNotifications] = useState<{ message: string; type: 'success' | 'error' | 'info' }[]>([]);

  // Check if user is logged in from localStorage on initial load
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Failed to parse stored user:', error);
        localStorage.removeItem('user');
      }
    }
  }, []);

  // Auth functions
  const login = async (email: string, password: string) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const foundUser = allUsers.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('user', JSON.stringify(foundUser));
      return { success: true, message: 'Login successful' };
    }
    
    return { success: false, message: 'Invalid email or password' };
  };
  
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  // Grade functions
  const submitGrade = async (gradeData: Omit<Grade, 'id' | 'grade' | 'gradePoint'>) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    try {
      // Calculate grade and grade point
      const { score } = gradeData;
      let gradeValue = '';
      let gradePoint = 0;
      
      if (score >= 70) { gradeValue = 'A'; gradePoint = 5; }
      else if (score >= 60) { gradeValue = 'B'; gradePoint = 4; }
      else if (score >= 50) { gradeValue = 'C'; gradePoint = 3; }
      else if (score >= 45) { gradeValue = 'D'; gradePoint = 2; }
      else if (score >= 40) { gradeValue = 'E'; gradePoint = 1; }
      else { gradeValue = 'F'; gradePoint = 0; }
      
      // Create new grade
      const newGrade: Grade = {
        id: (allGrades.length + 1).toString(),
        grade: gradeValue,
        gradePoint,
        ...gradeData
      };
      
      // Add to grades
      setAllGrades(prev => [...prev, newGrade]);
      
      return { success: true, message: 'Grade submitted successfully' };
    } catch (error) {
      console.error('Error submitting grade:', error);
      return { success: false, message: 'Failed to submit grade' };
    }
  };
  
  const getStudentGrades = (studentId: string) => {
    return allGrades.filter(grade => grade.studentId === studentId);
  };

  // Transcript functions
  const generateTranscript = async (studentId: string) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    try {
      // Get student grades
      const studentGrades = getStudentGrades(studentId);
      
      if (studentGrades.length === 0) {
        return { success: false, message: 'No grades found for this student' };
      }
      
      // Calculate CGPA
      let totalPoints = 0;
      let totalCreditHours = 0;
      
      const transcriptCourses = studentGrades.map(grade => {
        const courseDetails = allCourses.find(c => c.id === grade.courseId);
        
        if (courseDetails) {
          totalPoints += grade.gradePoint * courseDetails.creditHours;
          totalCreditHours += courseDetails.creditHours;
        }
        
        return {
          ...grade,
          courseDetails: courseDetails || { id: '', code: '', title: 'Unknown Course', creditHours: 0, semester: 'First' as const, level: 0 }
        };
      });
      
      const cgpa = totalCreditHours > 0 ? totalPoints / totalCreditHours : 0;
      
      // Check if transcript already exists
      const existingTranscript = allTranscripts.find(t => t.studentId === studentId);
      
      if (existingTranscript) {
        // Update existing transcript
        const updatedTranscript = {
          ...existingTranscript,
          courses: transcriptCourses,
          generatedAt: new Date().toISOString(),
          cgpa: parseFloat(cgpa.toFixed(2))
        };
        
        setAllTranscripts(prev => 
          prev.map(t => t.id === existingTranscript.id ? updatedTranscript : t)
        );
        
        return { 
          success: true, 
          transcript: updatedTranscript,
          message: 'Transcript updated successfully' 
        };
      } else {
        // Create new transcript
        const newTranscript: Transcript = {
          id: (allTranscripts.length + 1).toString(),
          studentId,
          courses: transcriptCourses,
          generatedAt: new Date().toISOString(),
          verificationId: `BSUTRANS-${new Date().getFullYear()}-${(allTranscripts.length + 1).toString().padStart(3, '0')}`,
          cgpa: parseFloat(cgpa.toFixed(2))
        };
        
        setAllTranscripts(prev => [...prev, newTranscript]);
        
        return { 
          success: true, 
          transcript: newTranscript,
          message: 'Transcript generated successfully' 
        };
      }
    } catch (error) {
      console.error('Error generating transcript:', error);
      return { success: false, message: 'Failed to generate transcript' };
    }
  };
  
  const getStudentTranscript = (studentId: string) => {
    return allTranscripts.find(t => t.studentId === studentId) || null;
  };
  
  const verifyTranscript = async (verificationId: string) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const transcript = allTranscripts.find(t => t.verificationId === verificationId);
    
    if (transcript) {
      return { 
        success: true, 
        transcript,
        message: 'Transcript verified successfully' 
      };
    }
    
    return { success: false, message: 'Invalid verification ID' };
  };

  // Notification function
  const showNotification = (message: string, type: 'success' | 'error' | 'info') => {
    setNotifications(prev => [...prev, { message, type }]);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.message !== message));
    }, 3000);
  };

  // Context value
  const value: AppContextType = {
    // Auth
    user,
    isAuthenticated: !!user,
    login,
    logout,
    
    // Users
    allUsers,
    
    // Grades
    allGrades,
    submitGrade,
    getStudentGrades,
    
    // Courses
    allCourses,
    
    // Transcripts
    allTranscripts,
    generateTranscript,
    getStudentTranscript,
    verifyTranscript,
    
    // Notifications
    showNotification
  };

  return (
    <AppContext.Provider value={value}>
      {children}
      
      {/* Simple notification system */}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
        {notifications.map((notification, index) => (
          <div 
            key={index} 
            className={`p-3 rounded-md shadow-md ${
              notification.type === 'success' ? 'bg-green-500' : 
              notification.type === 'error' ? 'bg-red-500' : 
              'bg-blue-500'
            } text-white`}
          >
            {notification.message}
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
};

// Custom hook to use the context
export const useApp = () => {
  const context = useContext(AppContext);
  
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  
  return context;
};

export default AppContext;
