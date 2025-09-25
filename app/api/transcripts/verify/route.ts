import { NextRequest, NextResponse } from 'next/server';
import { transcripts, grades, courses } from '../../../../lib/mockData';

// POST /api/transcripts/verify - Verify a transcript by verificationId
export async function POST(request: NextRequest) {
  try {
    const { verificationId } = await request.json();
    
    // Validate required fields
    if (!verificationId) {
      return NextResponse.json(
        { success: false, message: 'Verification ID is required' },
        { status: 400 }
      );
    }
    
    // Find transcript with matching verification ID
    const transcript = transcripts.find(t => t.verificationId === verificationId);
    
    if (!transcript) {
      return NextResponse.json(
        { success: false, message: 'Invalid verification ID' },
        { status: 404 }
      );
    }
    
    // Get student grades and add course details
    const studentGrades = grades.filter(grade => grade.studentId === transcript.studentId);
    const transcriptWithCourses = {
      ...transcript,
      courses: studentGrades.map(grade => {
        const courseDetails = courses.find(course => course.id === grade.courseId);
        return {
          ...grade,
          courseDetails: courseDetails || { 
            id: '', 
            code: '', 
            title: 'Unknown Course', 
            creditHours: 0, 
            semester: 'First' as const, 
            level: 0 
          }
        };
      })
    };
    
    return NextResponse.json({
      success: true,
      message: 'Transcript verified successfully',
      transcript: transcriptWithCourses
    });
  } catch (error) {
    console.error('Error verifying transcript:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to verify transcript' },
      { status: 500 }
    );
  }
}
