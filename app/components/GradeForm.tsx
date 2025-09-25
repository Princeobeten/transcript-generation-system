'use client';

import { useState } from 'react';
import { useGrades } from '../../hooks/useGrades';
import { useApp } from '../../context/AppContext';

const GradeForm = () => {
  const { allCourses } = useApp();
  const { submitGrade, loading } = useGrades();
  
  const [formData, setFormData] = useState({
    studentId: '',
    courseId: '',
    score: '',
    academicYear: '',
    semester: 'First' as 'First' | 'Second'
  });
  
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'score' ? value : value
    }));
    
    // Clear messages when form changes
    setFormError(null);
    setFormSuccess(null);
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.studentId || !formData.courseId || !formData.score || !formData.academicYear || !formData.semester) {
      setFormError('All fields are required');
      return;
    }
    
    // Validate score is a number between 0 and 100
    const score = Number(formData.score);
    if (isNaN(score) || score < 0 || score > 100) {
      setFormError('Score must be a number between 0 and 100');
      return;
    }
    
    // Validate academic year format (e.g., 2022/2023)
    const yearRegex = /^\d{4}\/\d{4}$/;
    if (!yearRegex.test(formData.academicYear)) {
      setFormError('Academic year must be in format YYYY/YYYY (e.g., 2022/2023)');
      return;
    }
    
    try {
      const result = await submitGrade({
        ...formData,
        score
      });
      
      if (result.success) {
        setFormSuccess('Grade submitted successfully');
        // Reset form
        setFormData({
          studentId: '',
          courseId: '',
          score: '',
          academicYear: '',
          semester: 'First'
        });
      } else {
        setFormError(result.message);
      }
    } catch (error) {
      setFormError('An unexpected error occurred');
      console.error(error);
    }
  };
  
  // Generate academic year options (last 5 years)
  const currentYear = new Date().getFullYear();
  const academicYears = [];
  for (let i = 0; i < 5; i++) {
    const startYear = currentYear - i;
    const endYear = startYear + 1;
    academicYears.push(`${startYear}/${endYear}`);
  }

  return (
    <div className="card">
      <h2 className="text-xl font-bold mb-4">Input Student Grade</h2>
      
      {formError && (
        <div className="bg-red-500/20 border border-red-500 text-white p-3 rounded-md mb-4">
          {formError}
        </div>
      )}
      
      {formSuccess && (
        <div className="bg-green-500/20 border border-green-500 text-white p-3 rounded-md mb-4">
          {formSuccess}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="studentId" className="block text-sm font-medium text-foreground/80 mb-1">
              Student ID
            </label>
            <input
              id="studentId"
              name="studentId"
              type="text"
              value={formData.studentId}
              onChange={handleChange}
              className="input w-full"
              placeholder="e.g., BSU/CMP/19/1001"
              required
            />
          </div>
          
          <div>
            <label htmlFor="courseId" className="block text-sm font-medium text-foreground/80 mb-1">
              Course
            </label>
            <select
              id="courseId"
              name="courseId"
              value={formData.courseId}
              onChange={handleChange}
              className="input w-full"
              required
            >
              <option value="">Select Course</option>
              {allCourses.map(course => (
                <option key={course.id} value={course.id}>
                  {course.code} - {course.title}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label htmlFor="score" className="block text-sm font-medium text-foreground/80 mb-1">
              Score (0-100)
            </label>
            <input
              id="score"
              name="score"
              type="number"
              min="0"
              max="100"
              value={formData.score}
              onChange={handleChange}
              className="input w-full"
              placeholder="e.g., 85"
              required
            />
          </div>
          
          <div>
            <label htmlFor="academicYear" className="block text-sm font-medium text-foreground/80 mb-1">
              Academic Year
            </label>
            <select
              id="academicYear"
              name="academicYear"
              value={formData.academicYear}
              onChange={handleChange}
              className="input w-full"
              required
            >
              <option value="">Select Academic Year</option>
              {academicYears.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label htmlFor="semester" className="block text-sm font-medium text-foreground/80 mb-1">
              Semester
            </label>
            <select
              id="semester"
              name="semester"
              value={formData.semester}
              onChange={handleChange}
              className="input w-full"
              required
            >
              <option value="First">First Semester</option>
              <option value="Second">Second Semester</option>
            </select>
          </div>
        </div>
        
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary w-full flex items-center justify-center"
        >
          {loading ? (
            <>
              <span className="inline-block h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
              Submitting...
            </>
          ) : 'Submit Grade'}
        </button>
      </form>
    </div>
  );
};

export default GradeForm;
