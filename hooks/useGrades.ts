'use client';

import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Grade } from '../lib/mockData';

interface GradeSubmission {
  studentId: string;
  courseId: string;
  score: number;
  academicYear: string;
  semester: 'First' | 'Second';
}

export const useGrades = () => {
  const { allGrades, submitGrade, getStudentGrades, showNotification } = useApp();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitNewGrade = async (gradeData: GradeSubmission) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await submitGrade(gradeData);
      
      if (result.success) {
        showNotification('Grade submitted successfully', 'success');
      } else {
        setError(result.message);
        showNotification(result.message, 'error');
      }
      
      return result;
    } catch (err) {
      const errorMessage = 'An unexpected error occurred';
      setError(errorMessage);
      showNotification(errorMessage, 'error');
      console.error(err);
      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const getGradesByStudent = (studentId: string): Grade[] => {
    return getStudentGrades(studentId);
  };

  return {
    grades: allGrades,
    loading,
    error,
    submitGrade: submitNewGrade,
    getGradesByStudent,
  };
};

export default useGrades;
