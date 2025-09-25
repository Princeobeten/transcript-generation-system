'use client';

import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Transcript } from '../lib/mockData';

export const useTranscripts = () => {
  const { 
    allTranscripts, 
    generateTranscript, 
    getStudentTranscript, 
    verifyTranscript,
    showNotification 
  } = useApp();
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateNewTranscript = async (studentId: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await generateTranscript(studentId);
      
      if (result.success) {
        showNotification('Transcript generated successfully', 'success');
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

  const getTranscriptByStudent = (studentId: string): Transcript | null => {
    return getStudentTranscript(studentId);
  };

  const verifyTranscriptById = async (verificationId: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await verifyTranscript(verificationId);
      
      if (result.success) {
        showNotification('Transcript verified successfully', 'success');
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

  return {
    transcripts: allTranscripts,
    loading,
    error,
    generateTranscript: generateNewTranscript,
    getTranscriptByStudent,
    verifyTranscript: verifyTranscriptById,
  };
};

export default useTranscripts;
