'use client';

import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import Image from 'next/image';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading, error } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Benue State University</h1>
          <h2 className="text-xl text-foreground/80">Transcript Generation System</h2>
        </div>
        
        <div className="bg-primary rounded-lg shadow-lg p-8">
          <div className="text-center mb-6">
            <h3 className="text-xl font-semibold text-foreground">Login</h3>
            <p className="text-sm text-foreground/70 mt-1">Enter your credentials to access your account</p>
          </div>
          
          {error && (
            <div className="bg-red-500/20 border border-red-500 text-white p-3 rounded-md mb-4">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="email" className="block text-sm font-medium text-foreground/80 mb-1">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input w-full"
                placeholder="Enter your email"
                required
              />
            </div>
            
            <div className="mb-6">
              <label htmlFor="password" className="block text-sm font-medium text-foreground/80 mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input w-full"
                placeholder="Enter your password"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full flex items-center justify-center"
            >
              {loading ? (
                <span className="inline-block h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
              ) : null}
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-foreground/70">
              Demo Accounts:
            </p>
            <div className="grid grid-cols-1 gap-2 mt-2 text-xs text-foreground/80">
              <div className="bg-primary/30 p-2 rounded">
                <p><strong>Student:</strong> student@bsu.edu.ng / password123</p>
              </div>
              <div className="bg-primary/30 p-2 rounded">
                <p><strong>Faculty:</strong> faculty@bsu.edu.ng / password123</p>
              </div>
              <div className="bg-primary/30 p-2 rounded">
                <p><strong>Admin:</strong> admin@bsu.edu.ng / password123</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-6">
          <p className="text-sm text-foreground/60">
            &copy; {new Date().getFullYear()} Benue State University. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
