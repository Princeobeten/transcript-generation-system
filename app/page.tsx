'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '../context/AppContext';
import Link from 'next/link';

export default function Home() {
  const { isAuthenticated, user } = useApp();
  const router = useRouter();

  // Redirect authenticated users to appropriate page
  useEffect(() => {
    if (isAuthenticated) {
      if (user?.role === 'student') {
        router.push('/transcripts');
      } else {
        router.push('/dashboard');
      }
    }
  }, [isAuthenticated, user, router]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <div className="relative bg-primary py-24 px-6 sm:px-12 md:px-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/70 z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Benue State University<br />
              <span className="text-2xl md:text-4xl">Transcript Generation System</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8">
              A secure, efficient platform for generating, managing, and verifying academic transcripts
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/login" className="btn btn-primary text-center px-8 py-3 text-lg">
                Login to System
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 px-6 sm:px-12 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card hover:scale-105 transition-transform">
            <div className="flex flex-col items-center text-center p-6">
              <div className="bg-cta/20 p-4 rounded-full mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cta" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Secure Authentication</h3>
              <p className="opacity-80">Role-based access control for students, faculty, and administrators</p>
            </div>
          </div>
          
          <div className="card hover:scale-105 transition-transform">
            <div className="flex flex-col items-center text-center p-6">
              <div className="bg-cta/20 p-4 rounded-full mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cta" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Digital Transcripts</h3>
              <p className="opacity-80">Generate and view academic transcripts with real-time grade calculations</p>
            </div>
          </div>
          
          <div className="card hover:scale-105 transition-transform">
            <div className="flex flex-col items-center text-center p-6">
              <div className="bg-cta/20 p-4 rounded-full mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cta" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Performance Analytics</h3>
              <p className="opacity-80">Comprehensive reports and analytics for academic performance tracking</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-primary/80 py-8 px-6 text-center text-white/80">
        <p>© {new Date().getFullYear()} Benue State University. All rights reserved.</p>
        <p className="mt-2 text-sm">Transcript Generation System - Prototype</p>
      </footer>
    </div>
  );
}
