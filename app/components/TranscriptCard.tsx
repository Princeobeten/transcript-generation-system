'use client';

import { Transcript } from '../../lib/mockData';
import { useState } from 'react';

interface TranscriptCardProps {
  transcript: Transcript;
}

const TranscriptCard = ({ transcript }: TranscriptCardProps) => {
  const [isPrinting, setIsPrinting] = useState(false);
  
  // Group courses by academic year and semester
  const groupedCourses = transcript.courses.reduce((acc, course) => {
    const key = `${course.academicYear}-${course.semester}`;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(course);
    return acc;
  }, {} as Record<string, typeof transcript.courses>);
  
  // Sort keys by academic year and semester
  const sortedKeys = Object.keys(groupedCourses).sort();
  
  const handlePrint = () => {
    setIsPrinting(true);
    setTimeout(() => {
      window.print();
      setIsPrinting(false);
    }, 100);
  };

  return (
    <div className="bg-primary text-white rounded-lg shadow-lg p-6 print:shadow-none print:border print:border-gray-300">
      {/* Print button - hidden when printing */}
      <div className="flex justify-end mb-4 print:hidden">
        <button 
          onClick={handlePrint}
          disabled={isPrinting}
          className="btn btn-primary flex items-center gap-2"
        >
          {isPrinting ? (
            <>
              <span className="inline-block h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              Preparing...
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5 4v3H4a2 2 0 00-2 2v3a2 2 0 002 2h1v2a2 2 0 002 2h6a2 2 0 002-2v-2h1a2 2 0 002-2V9a2 2 0 00-2-2h-1V4a2 2 0 00-2-2H7a2 2 0 00-2 2zm8 0H7v3h6V4zm0 8H7v4h6v-4z" clipRule="evenodd" />
              </svg>
              Print Transcript
            </>
          )}
        </button>
      </div>
      
      {/* Header */}
      <div className="text-center mb-6 border-b border-white/20 pb-4">
        <h1 className="text-2xl font-bold mb-1">BENUE STATE UNIVERSITY</h1>
        <h2 className="text-xl">ACADEMIC TRANSCRIPT</h2>
        <p className="text-sm mt-2 opacity-80">Makurdi, Nigeria</p>
      </div>
      
      {/* Student Info */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p><strong>Student ID:</strong> {transcript.studentId}</p>
          <p><strong>Generated:</strong> {new Date(transcript.generatedAt).toLocaleDateString()}</p>
        </div>
        <div className="text-right">
          <p><strong>Verification ID:</strong> {transcript.verificationId}</p>
          <p><strong>CGPA:</strong> {transcript.cgpa.toFixed(2)}</p>
        </div>
      </div>
      
      {/* Transcript Content */}
      <div className="mb-6">
        {sortedKeys.map((key) => {
          const [academicYear, semester] = key.split('-');
          const semesterCourses = groupedCourses[key];
          
          // Calculate semester GPA
          let totalPoints = 0;
          let totalCreditHours = 0;
          
          semesterCourses.forEach(course => {
            if (course.courseDetails) {
              totalPoints += course.gradePoint * course.courseDetails.creditHours;
              totalCreditHours += course.courseDetails.creditHours;
            }
          });
          
          const semesterGPA = totalCreditHours > 0 ? totalPoints / totalCreditHours : 0;
          
          return (
            <div key={key} className="mb-6">
              <h3 className="text-lg font-bold mb-2 bg-primary/30 p-2">
                {academicYear} - {semester} Semester
              </h3>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/20">
                      <th className="py-2 text-left">Course Code</th>
                      <th className="py-2 text-left">Course Title</th>
                      <th className="py-2 text-center">Credit Hours</th>
                      <th className="py-2 text-center">Score</th>
                      <th className="py-2 text-center">Grade</th>
                      <th className="py-2 text-center">Grade Point</th>
                    </tr>
                  </thead>
                  <tbody>
                    {semesterCourses.map((course, index) => (
                      <tr key={index} className="border-b border-white/10">
                        <td className="py-2">{course.courseDetails?.code || 'N/A'}</td>
                        <td className="py-2">{course.courseDetails?.title || 'Unknown Course'}</td>
                        <td className="py-2 text-center">{course.courseDetails?.creditHours || 'N/A'}</td>
                        <td className="py-2 text-center">{course.score}</td>
                        <td className="py-2 text-center">{course.grade}</td>
                        <td className="py-2 text-center">{course.gradePoint}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-primary/30">
                      <td colSpan={3} className="py-2 font-bold">Semester GPA:</td>
                      <td colSpan={3} className="py-2 text-center font-bold">{semesterGPA.toFixed(2)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Summary */}
      <div className="border-t border-white/20 pt-4">
        <div className="flex justify-between items-center">
          <div>
            <p><strong>Total Credit Hours:</strong> {transcript.courses.reduce((sum, course) => 
              sum + (course.courseDetails?.creditHours || 0), 0
            )}</p>
          </div>
          <div>
            <p className="text-xl font-bold">CGPA: {transcript.cgpa.toFixed(2)}</p>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="mt-8 text-center text-sm opacity-70">
        <p>This transcript is official only when it bears the university seal and signature of the registrar.</p>
        <p className="mt-2">Verify this transcript at: bsu.edu.ng/verify-transcript</p>
      </div>
    </div>
  );
};

export default TranscriptCard;
