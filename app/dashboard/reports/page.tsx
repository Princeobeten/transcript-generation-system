'use client';

import { useState, useEffect } from 'react';
import { useApp } from '../../../context/AppContext';

type ReportType = 'performance' | 'students';

interface PerformanceReport {
  courseId: string;
  courseCode: string;
  courseTitle: string;
  totalStudents: number;
  averageScore: number;
  gradeDistribution: {
    A: number;
    B: number;
    C: number;
    D: number;
    E: number;
    F: number;
  };
}

interface StudentReport {
  studentId: string;
  name: string;
  email: string;
  department: string;
  totalCourses: number;
  cgpa: number;
}

export default function ReportsPage() {
  const { allCourses, allGrades, allTranscripts, allUsers } = useApp();
  const [reportType, setReportType] = useState<ReportType>('performance');
  const [loading, setLoading] = useState(false);
  const [performanceReport, setPerformanceReport] = useState<PerformanceReport[]>([]);
  const [studentReport, setStudentReport] = useState<StudentReport[]>([]);

  // Generate reports on component mount and when report type changes
  useEffect(() => {
    generateReport(reportType);
  }, [reportType]);

  const generateReport = async (type: ReportType) => {
    setLoading(true);
    
    try {
      if (type === 'performance') {
        // Generate performance report
        const report = allCourses.map(course => {
          const courseGrades = allGrades.filter(grade => grade.courseId === course.id);
          const totalScore = courseGrades.reduce((sum, grade) => sum + grade.score, 0);
          const averageScore = courseGrades.length > 0 ? totalScore / courseGrades.length : 0;
          
          // Count grades by letter
          const gradeDistribution = {
            A: courseGrades.filter(g => g.grade === 'A').length,
            B: courseGrades.filter(g => g.grade === 'B').length,
            C: courseGrades.filter(g => g.grade === 'C').length,
            D: courseGrades.filter(g => g.grade === 'D').length,
            E: courseGrades.filter(g => g.grade === 'E').length,
            F: courseGrades.filter(g => g.grade === 'F').length,
          };
          
          return {
            courseId: course.id,
            courseCode: course.code,
            courseTitle: course.title,
            totalStudents: courseGrades.length,
            averageScore: parseFloat(averageScore.toFixed(2)),
            gradeDistribution
          };
        });
        
        setPerformanceReport(report);
      } else {
        // Generate student report
        const students = allUsers.filter(user => user.role === 'student');
        
        const report = students.map(student => {
          const studentGrades = allGrades.filter(grade => grade.studentId === student.studentId);
          const transcript = allTranscripts.find(t => t.studentId === student.studentId);
          
          return {
            studentId: student.studentId || '',
            name: student.name,
            email: student.email,
            department: student.department || '',
            totalCourses: studentGrades.length,
            cgpa: transcript?.cgpa || 0
          };
        });
        
        setStudentReport(report);
      }
    } catch (error) {
      console.error('Error generating report:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Academic Reports</h1>
      
      {/* Report Type Selector */}
      <div className="card mb-8">
        <h2 className="text-xl font-bold mb-4">Select Report Type</h2>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => setReportType('performance')}
            className={`btn ${reportType === 'performance' ? 'btn-primary' : 'bg-primary/50 text-white hover:bg-primary/70'}`}
          >
            Course Performance
          </button>
          <button
            onClick={() => setReportType('students')}
            className={`btn ${reportType === 'students' ? 'btn-primary' : 'bg-primary/50 text-white hover:bg-primary/70'}`}
          >
            Student Performance
          </button>
        </div>
      </div>
      
      {/* Report Content */}
      <div className="card">
        <h2 className="text-xl font-bold mb-4">
          {reportType === 'performance' ? 'Course Performance Report' : 'Student Performance Report'}
        </h2>
        
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cta"></div>
          </div>
        ) : reportType === 'performance' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="py-3 px-4 text-left">Course Code</th>
                  <th className="py-3 px-4 text-left">Course Title</th>
                  <th className="py-3 px-4 text-center">Students</th>
                  <th className="py-3 px-4 text-center">Avg. Score</th>
                  <th className="py-3 px-4 text-center">Grade Distribution</th>
                </tr>
              </thead>
              <tbody>
                {performanceReport.length > 0 ? (
                  performanceReport.map((course, index) => (
                    <tr key={index} className="border-b border-white/10">
                      <td className="py-3 px-4">{course.courseCode}</td>
                      <td className="py-3 px-4">{course.courseTitle}</td>
                      <td className="py-3 px-4 text-center">{course.totalStudents}</td>
                      <td className="py-3 px-4 text-center">{course.averageScore}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-center gap-2">
                          {Object.entries(course.gradeDistribution).map(([grade, count]) => (
                            <div key={grade} className="text-center">
                              <div className={`px-2 py-1 rounded-md ${
                                grade === 'A' ? 'bg-green-500/20' :
                                grade === 'B' ? 'bg-blue-500/20' :
                                grade === 'C' ? 'bg-yellow-500/20' :
                                grade === 'D' ? 'bg-orange-500/20' :
                                grade === 'E' ? 'bg-red-500/20' :
                                'bg-gray-500/20'
                              }`}>
                                {grade}: {count}
                              </div>
                            </div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-4 text-center opacity-70">
                      No course data available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="py-3 px-4 text-left">Student ID</th>
                  <th className="py-3 px-4 text-left">Name</th>
                  <th className="py-3 px-4 text-left">Department</th>
                  <th className="py-3 px-4 text-center">Courses</th>
                  <th className="py-3 px-4 text-center">CGPA</th>
                </tr>
              </thead>
              <tbody>
                {studentReport.length > 0 ? (
                  studentReport.map((student, index) => (
                    <tr key={index} className="border-b border-white/10">
                      <td className="py-3 px-4">{student.studentId}</td>
                      <td className="py-3 px-4">{student.name}</td>
                      <td className="py-3 px-4">{student.department}</td>
                      <td className="py-3 px-4 text-center">{student.totalCourses}</td>
                      <td className="py-3 px-4 text-center">
                        <span className={`inline-block px-2 py-1 rounded-md ${
                          student.cgpa >= 4.5 ? 'bg-green-500/20' :
                          student.cgpa >= 3.5 ? 'bg-blue-500/20' :
                          student.cgpa >= 2.5 ? 'bg-yellow-500/20' :
                          student.cgpa >= 1.5 ? 'bg-orange-500/20' :
                          'bg-red-500/20'
                        }`}>
                          {student.cgpa.toFixed(2)}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-4 text-center opacity-70">
                      No student data available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
