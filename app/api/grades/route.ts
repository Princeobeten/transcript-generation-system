import { NextRequest, NextResponse } from 'next/server';
import { grades, calculateGrade } from '../../../lib/mockData';

// GET /api/grades - Get all grades or filter by studentId
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const studentId = searchParams.get('studentId');
    
    if (studentId) {
      const studentGrades = grades.filter(grade => grade.studentId === studentId);
      return NextResponse.json({ success: true, grades: studentGrades });
    }
    
    return NextResponse.json({ success: true, grades });
  } catch (error) {
    console.error('Error fetching grades:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch grades' },
      { status: 500 }
    );
  }
}

// POST /api/grades - Add a new grade
export async function POST(request: NextRequest) {
  try {
    const { studentId, courseId, score, academicYear, semester } = await request.json();
    
    // Validate required fields
    if (!studentId || !courseId || score === undefined || !academicYear || !semester) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Calculate grade and grade point
    const { grade, gradePoint } = calculateGrade(score);
    
    // Create new grade
    const newGrade = {
      id: (grades.length + 1).toString(),
      studentId,
      courseId,
      score,
      grade,
      gradePoint,
      academicYear,
      semester
    };
    
    // In a real app, we would save this to a database
    // For this mock, we'll just return the new grade
    
    return NextResponse.json({
      success: true,
      message: 'Grade added successfully',
      grade: newGrade
    });
  } catch (error) {
    console.error('Error adding grade:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to add grade' },
      { status: 500 }
    );
  }
}
