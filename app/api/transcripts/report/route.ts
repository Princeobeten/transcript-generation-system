import { NextRequest, NextResponse } from 'next/server';
import { grades, courses, users } from '../../../../lib/mockData';

// GET /api/transcripts/report - Generate performance reports
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const reportType = searchParams.get('type') || 'performance';
    
    // Performance report - Average grades by course
    if (reportType === 'performance') {
      const coursePerformance = courses.map(course => {
        const courseGrades = grades.filter(grade => grade.courseId === course.id);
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
      
      return NextResponse.json({
        success: true,
        report: {
          type: 'performance',
          data: coursePerformance
        }
      });
    }
    
    // Student report - List of students with their CGPA
    if (reportType === 'students') {
      const students = users.filter(user => user.role === 'student');
      
      const studentReports = students.map(student => {
        const studentGrades = grades.filter(grade => grade.studentId === student.studentId);
        
        // Calculate CGPA
        let totalPoints = 0;
        let totalCreditHours = 0;
        
        studentGrades.forEach(grade => {
          const course = courses.find(c => c.id === grade.courseId);
          if (course) {
            totalPoints += grade.gradePoint * course.creditHours;
            totalCreditHours += course.creditHours;
          }
        });
        
        const cgpa = totalCreditHours > 0 ? totalPoints / totalCreditHours : 0;
        
        return {
          studentId: student.studentId,
          name: student.name,
          email: student.email,
          department: student.department,
          totalCourses: studentGrades.length,
          cgpa: parseFloat(cgpa.toFixed(2))
        };
      });
      
      return NextResponse.json({
        success: true,
        report: {
          type: 'students',
          data: studentReports
        }
      });
    }
    
    return NextResponse.json(
      { success: false, message: 'Invalid report type' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Error generating report:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to generate report' },
      { status: 500 }
    );
  }
}
