'use client';

import { useApp } from '../../context/AppContext';
import { useTranscripts } from '../../hooks/useTranscripts';
import { useGrades } from '../../hooks/useGrades';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Dashboard() {
  const { user } = useApp();
  const { transcripts } = useTranscripts();
  const { grades } = useGrades();
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalCourses: 0,
    totalGrades: 0,
    totalTranscripts: 0
  });

  // Calculate dashboard stats
  useEffect(() => {
    if (user) {
      // Count unique students
      const uniqueStudents = new Set(grades.map(grade => grade.studentId)).size;
      
      // Count unique courses
      const uniqueCourses = new Set(grades.map(grade => grade.courseId)).size;
      
      setStats({
        totalStudents: uniqueStudents,
        totalCourses: uniqueCourses,
        totalGrades: grades.length,
        totalTranscripts: transcripts.length
      });
    }
  }, [user, grades, transcripts]);

  // Render different dashboard based on user role
  const renderDashboard = () => {
    switch (user?.role) {
      case 'admin':
        return renderAdminDashboard();
      case 'faculty':
        return renderFacultyDashboard();
      case 'student':
        return renderStudentDashboard();
      default:
        return <div>Loading...</div>;
    }
  };

  // Admin dashboard
  const renderAdminDashboard = () => {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="card">
            <h3 className="text-lg font-medium">Students</h3>
            <p className="text-3xl font-bold">{stats.totalStudents}</p>
          </div>
          <div className="card">
            <h3 className="text-lg font-medium">Courses</h3>
            <p className="text-3xl font-bold">{stats.totalCourses}</p>
          </div>
          <div className="card">
            <h3 className="text-lg font-medium">Grades</h3>
            <p className="text-3xl font-bold">{stats.totalGrades}</p>
          </div>
          <div className="card">
            <h3 className="text-lg font-medium">Transcripts</h3>
            <p className="text-3xl font-bold">{stats.totalTranscripts}</p>
          </div>
        </div>
        
        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/dashboard/grades" className="card hover:scale-105 transition-transform">
              <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                  <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
                </svg>
                <div>
                  <h3 className="font-bold">Input Grades</h3>
                  <p className="text-sm opacity-80">Add or update student grades</p>
                </div>
              </div>
            </Link>
            <Link href="/dashboard/verify" className="card hover:scale-105 transition-transform">
              <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <h3 className="font-bold">Verify Transcript</h3>
                  <p className="text-sm opacity-80">Verify transcript authenticity</p>
                </div>
              </div>
            </Link>
            <Link href="/dashboard/reports" className="card hover:scale-105 transition-transform">
              <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 0l-2 2a1 1 0 101.414 1.414L8 10.414l1.293 1.293a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <div>
                  <h3 className="font-bold">Generate Reports</h3>
                  <p className="text-sm opacity-80">View performance reports</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
        
        {/* Recent Activity */}
        <div>
          <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
          <div className="card">
            <div className="space-y-4">
              {transcripts.slice(0, 3).map((transcript, index) => (
                <div key={index} className="flex items-center justify-between border-b border-white/10 pb-3 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium">Transcript Generated</p>
                    <p className="text-sm opacity-80">Student ID: {transcript.studentId}</p>
                  </div>
                  <div className="text-sm opacity-80">
                    {new Date(transcript.generatedAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
              
              {transcripts.length === 0 && (
                <p className="text-center py-4 opacity-70">No recent activity</p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Faculty dashboard
  const renderFacultyDashboard = () => {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-6">Faculty Dashboard</h1>
        
        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/dashboard/grades" className="card hover:scale-105 transition-transform">
              <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                  <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
                </svg>
                <div>
                  <h3 className="font-bold">Input Grades</h3>
                  <p className="text-sm opacity-80">Add or update student grades</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
        
        {/* Recent Grades */}
        <div>
          <h2 className="text-xl font-bold mb-4">Recently Added Grades</h2>
          <div className="card">
            <div className="space-y-4">
              {grades.slice(-5).reverse().map((grade, index) => (
                <div key={index} className="flex items-center justify-between border-b border-white/10 pb-3 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium">Student ID: {grade.studentId}</p>
                    <p className="text-sm opacity-80">Course ID: {grade.courseId}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-bold">{grade.grade}</p>
                    <p className="text-sm opacity-80">Score: {grade.score}</p>
                  </div>
                </div>
              ))}
              
              {grades.length === 0 && (
                <p className="text-center py-4 opacity-70">No grades added yet</p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Student dashboard
  const renderStudentDashboard = () => {
    // Get student's transcript
    const studentTranscript = transcripts.find(t => user && t.studentId === user.studentId);
    
    // Get student's grades
    const studentGrades = grades.filter(g => user && g.studentId === user.studentId);
    
    return (
      <div>
        <h1 className="text-2xl font-bold mb-6">Student Dashboard</h1>
        
        {/* Student Info */}
        <div className="card mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-bold">{user?.name}</h2>
              <p className="opacity-80">Student ID: {user?.studentId}</p>
              <p className="opacity-80">Department: {user?.department}</p>
            </div>
            <div className="mt-4 md:mt-0">
              <Link 
                href="/transcripts" 
                className="btn btn-primary inline-block"
              >
                View Transcript
              </Link>
            </div>
          </div>
        </div>
        
        {/* Academic Summary */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Academic Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="card">
              <h3 className="text-lg font-medium">CGPA</h3>
              <p className="text-3xl font-bold">{studentTranscript?.cgpa || 'N/A'}</p>
            </div>
            <div className="card">
              <h3 className="text-lg font-medium">Courses Completed</h3>
              <p className="text-3xl font-bold">{studentGrades.length}</p>
            </div>
            <div className="card">
              <h3 className="text-lg font-medium">Transcript Status</h3>
              <p className="text-xl font-bold">
                {studentTranscript ? (
                  <span className="text-green-400">Available</span>
                ) : (
                  <span className="text-yellow-400">Not Generated</span>
                )}
              </p>
            </div>
          </div>
        </div>
        
        {/* Recent Grades */}
        <div>
          <h2 className="text-xl font-bold mb-4">Recent Grades</h2>
          <div className="card">
            <div className="space-y-4">
              {studentGrades.slice(-5).reverse().map((grade, index) => (
                <div key={index} className="flex items-center justify-between border-b border-white/10 pb-3 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium">Course ID: {grade.courseId}</p>
                    <p className="text-sm opacity-80">{grade.academicYear}, {grade.semester} Semester</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-bold">{grade.grade}</p>
                    <p className="text-sm opacity-80">Score: {grade.score}</p>
                  </div>
                </div>
              ))}
              
              {studentGrades.length === 0 && (
                <p className="text-center py-4 opacity-70">No grades available</p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return renderDashboard();
}
