'use client';

import { ReactNode } from 'react';
import Sidebar from '../components/Sidebar';
import AuthCheck from '../components/AuthCheck';

interface TranscriptsLayoutProps {
  children: ReactNode;
}

const TranscriptsLayout = ({ children }: TranscriptsLayoutProps) => {
  return (
    <AuthCheck allowedRoles={['student', 'admin']}>
      <div className="flex h-screen bg-background text-foreground">
        {/* Sidebar - fixed width */}
        <div className="w-64 h-full">
          <Sidebar />
        </div>
        
        {/* Main content - flexible width */}
        <div className="flex-1 overflow-auto">
          <main className="p-6">
            {children}
          </main>
        </div>
      </div>
    </AuthCheck>
  );
};

export default TranscriptsLayout;
