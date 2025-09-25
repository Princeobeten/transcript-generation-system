'use client';

import { useState } from 'react';
import { useTranscripts } from '../../../hooks/useTranscripts';
import TranscriptCard from '../../components/TranscriptCard';

export default function VerifyPage() {
  const { verifyTranscript, loading } = useTranscripts();
  const [verificationId, setVerificationId] = useState('');
  const [verificationResult, setVerificationResult] = useState<{
    success: boolean;
    message: string;
    transcript?: any;
  } | null>(null);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!verificationId.trim()) {
      return;
    }
    
    const result = await verifyTranscript(verificationId);
    setVerificationResult(result);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Verify Transcript</h1>
      
      <div className="card mb-8">
        <h2 className="text-xl font-bold mb-4">Enter Verification ID</h2>
        <form onSubmit={handleVerify} className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            value={verificationId}
            onChange={(e) => setVerificationId(e.target.value)}
            placeholder="e.g., BSUTRANS-2023-001"
            className="input flex-1"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary md:w-auto"
          >
            {loading ? (
              <>
                <span className="inline-block h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                Verifying...
              </>
            ) : 'Verify Transcript'}
          </button>
        </form>
      </div>
      
      {verificationResult && (
        <div className="mb-8">
          <div className={`p-4 rounded-md mb-6 ${
            verificationResult.success ? 'bg-green-500/20 border border-green-500' : 'bg-red-500/20 border border-red-500'
          }`}>
            <div className="flex items-center gap-3">
              {verificationResult.success ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
              <p className="font-medium">{verificationResult.message}</p>
            </div>
          </div>
          
          {verificationResult.success && verificationResult.transcript && (
            <TranscriptCard transcript={verificationResult.transcript} />
          )}
        </div>
      )}
      
      <div className="card">
        <h2 className="text-xl font-bold mb-4">About Transcript Verification</h2>
        <p className="mb-4">
          The Benue State University Transcript Verification System allows you to verify the authenticity of academic transcripts issued by the university.
        </p>
        <p className="mb-4">
          Each transcript contains a unique verification ID that can be used to confirm its validity. This helps prevent fraud and ensures that only genuine transcripts are accepted by employers and other institutions.
        </p>
        <p>
          To verify a transcript, simply enter the verification ID found on the transcript document in the form above.
        </p>
      </div>
    </div>
  );
}
