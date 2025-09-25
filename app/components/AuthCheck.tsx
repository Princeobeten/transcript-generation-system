'use client';

import { useApp } from '../../context/AppContext';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { ReactNode } from 'react';

interface AuthCheckProps {
  children: ReactNode;
  allowedRoles?: ('student' | 'faculty' | 'admin')[];
}

const AuthCheck = ({ children, allowedRoles }: AuthCheckProps) => {
  const { isAuthenticated, user } = useApp();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // If not authenticated, redirect to login
    if (!isAuthenticated) {
      router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }

    // If roles are specified and user's role is not allowed, redirect
    if (allowedRoles && user && !allowedRoles.includes(user.role)) {
      // Redirect based on role
      if (user.role === 'student') {
        router.push('/transcripts');
      } else {
        router.push('/dashboard');
      }
    }
  }, [isAuthenticated, user, router, pathname, allowedRoles]);

  // If not authenticated or role not allowed, don't render children
  if (!isAuthenticated || (allowedRoles && user && !allowedRoles.includes(user.role))) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cta"></div>
      </div>
    );
  }

  // Otherwise, render children
  return <>{children}</>;
};

export default AuthCheck;
