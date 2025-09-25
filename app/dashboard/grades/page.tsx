'use client';

import { useApp } from '../../../context/AppContext';
import { useGrades } from '../../../hooks/useGrades';
import GradeForm from '../../components/GradeForm';
import { useState } from 'react';

export default function GradesPage() {
  const { allGrades, allCourses } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Filter grades based on search term
  const filteredGrades = allGrades.filter(grade => 
    grade.studentId.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  // Get course details for a grade
  const getCourseDetails = (courseId: string) => {
    return allCourses.find(course => course.id === courseId);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Grade Management</h1>
      
      {/* Grade Input Form */}
      <div className="mb-8">
        <GradeForm />
      </div>
      
      {/* Grade Listing */}
      <div>
        <h2 className="text-xl font-bold mb-4">Recent Grades</h2>
        
        {/* Search */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search by student ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input w-full md:w-1/3"
          />
        </div>
        
        {/* Grades Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="py-3 px-4 text-left">Student ID</th>
                  <th className="py-3 px-4 text-left">Course</th>
                  <th className="py-3 px-4 text-center">Score</th>
                  <th className="py-3 px-4 text-center">Grade</th>
                  <th className="py-3 px-4 text-center">Academic Year</th>
                  <th className="py-3 px-4 text-center">Semester</th>
                </tr>
              </thead>
              <tbody>
                {filteredGrades.length > 0 ? (
                  filteredGrades.map((grade, index) => {
                    const course = getCourseDetails(grade.courseId);
                    return (
                      <tr key={index} className="border-b border-white/10">
                        <td className="py-3 px-4">{grade.studentId}</td>
                        <td className="py-3 px-4">{course ? `${course.code} - ${course.title}` : 'Unknown Course'}</td>
                        <td className="py-3 px-4 text-center">{grade.score}</td>
                        <td className="py-3 px-4 text-center">
                          <span className={`inline-block px-2 py-1 rounded-md ${
                            grade.grade === 'A' ? 'bg-green-500/20' :
                            grade.grade === 'B' ? 'bg-blue-500/20' :
                            grade.grade === 'C' ? 'bg-yellow-500/20' :
                            grade.grade === 'D' ? 'bg-orange-500/20' :
                            grade.grade === 'E' ? 'bg-red-500/20' :
                            'bg-gray-500/20'
                          }`}>
                            {grade.grade}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center">{grade.academicYear}</td>
                        <td className="py-3 px-4 text-center">{grade.semester}</td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className="py-4 text-center opacity-70">
                      {searchTerm ? 'No matching grades found' : 'No grades available'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
