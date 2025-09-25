'use client';

import { useApp } from '../context/AppContext';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export const useAuth = () => {
  const { user, isAuthenticated, login, logout } = useApp();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await login(email, password);
      
      if (result.success) {
        // Redirect based on user role
        if (user?.role === 'student') {
          router.push('/transcripts');
        } else {
          router.push('/dashboard');
        }
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError('An unexpected error occurred');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return {
    user,
    isAuthenticated,
    loading,
    error,
    login: handleLogin,
    logout: handleLogout,
  };
};

export default useAuth;
