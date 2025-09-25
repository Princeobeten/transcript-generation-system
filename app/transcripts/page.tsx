'use client';

import { useApp } from '../../context/AppContext';
import { useTranscripts } from '../../hooks/useTranscripts';
import TranscriptCard from '../components/TranscriptCard';
import { useState, useEffect } from 'react';

export default function TranscriptsPage() {
  const { user } = useApp();
  const { generateTranscript, getTranscriptByStudent, loading } = useTranscripts();
  const [transcript, setTranscript] = useState<ReturnType<typeof getTranscriptByStudent>>(null);
  const [generating, setGenerating] = useState(false);

  // Fetch transcript on component mount
  useEffect(() => {
    if (user?.studentId) {
      const studentTranscript = getTranscriptByStudent(user.studentId);
      setTranscript(studentTranscript);
    }
  }, [user, getTranscriptByStudent]);

  const handleGenerateTranscript = async () => {
    if (!user?.studentId) return;
    
    setGenerating(true);
    try {
      const result = await generateTranscript(user.studentId);
      if (result.success && result.transcript) {
        setTranscript(result.transcript);
      }
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Academic Transcript</h1>
      
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cta"></div>
        </div>
      ) : transcript ? (
        <TranscriptCard transcript={transcript} />
      ) : (
        <div className="bg-primary text-white rounded-lg shadow-lg p-6 text-center">
          <h2 className="text-xl font-bold mb-4">No Transcript Available</h2>
          <p className="mb-6">Your transcript has not been generated yet.</p>
          <button 
            onClick={handleGenerateTranscript}
            disabled={generating}
            className="btn btn-primary"
          >
            {generating ? (
              <>
                <span className="inline-block h-4 w-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Generating...
              </>
            ) : 'Generate Transcript'}
          </button>
        </div>
      )}
    </div>
  );
}
