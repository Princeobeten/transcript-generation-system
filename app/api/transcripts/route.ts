import { NextRequest, NextResponse } from 'next/server';
import { transcripts, grades, courses } from '../../../lib/mockData';

// GET /api/transcripts - Get all transcripts or filter by studentId
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const studentId = searchParams.get('studentId');
    
    if (studentId) {
      const studentTranscript = transcripts.find(transcript => transcript.studentId === studentId);
      
      if (!studentTranscript) {
        return NextResponse.json(
          { success: false, message: 'Transcript not found' },
          { status: 404 }
        );
      }
      
      // Get student grades and add course details
      const studentGrades = grades.filter(grade => grade.studentId === studentId);
      const transcriptWithCourses = {
        ...studentTranscript,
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
      
      return NextResponse.json({ success: true, transcript: transcriptWithCourses });
    }
    
    return NextResponse.json({ success: true, transcripts });
  } catch (error) {
    console.error('Error fetching transcripts:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch transcripts' },
      { status: 500 }
    );
  }
}

// POST /api/transcripts - Generate a new transcript
export async function POST(request: NextRequest) {
  try {
    const { studentId } = await request.json();
    
    // Validate required fields
    if (!studentId) {
      return NextResponse.json(
        { success: false, message: 'Student ID is required' },
        { status: 400 }
      );
    }
    
    // Get student grades
    const studentGrades = grades.filter(grade => grade.studentId === studentId);
    
    if (studentGrades.length === 0) {
      return NextResponse.json(
        { success: false, message: 'No grades found for this student' },
        { status: 404 }
      );
    }
    
    // Calculate CGPA
    let totalPoints = 0;
    let totalCreditHours = 0;
    
    const transcriptCourses = studentGrades.map(grade => {
      const courseDetails = courses.find(c => c.id === grade.courseId);
      
      if (courseDetails) {
        totalPoints += grade.gradePoint * courseDetails.creditHours;
        totalCreditHours += courseDetails.creditHours;
      }
      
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
    });
    
    const cgpa = totalCreditHours > 0 ? totalPoints / totalCreditHours : 0;
    
    // Check if transcript already exists
    const existingTranscript = transcripts.find(t => t.studentId === studentId);
    
    if (existingTranscript) {
      // Update existing transcript
      const updatedTranscript = {
        ...existingTranscript,
        courses: transcriptCourses,
        generatedAt: new Date().toISOString(),
        cgpa: parseFloat(cgpa.toFixed(2))
      };
      
      return NextResponse.json({
        success: true,
        message: 'Transcript updated successfully',
        transcript: updatedTranscript
      });
    } else {
      // Create new transcript
      const newTranscript = {
        id: (transcripts.length + 1).toString(),
        studentId,
        courses: transcriptCourses,
        generatedAt: new Date().toISOString(),
        verificationId: `BSUTRANS-${new Date().getFullYear()}-${(transcripts.length + 1).toString().padStart(3, '0')}`,
        cgpa: parseFloat(cgpa.toFixed(2))
      };
      
      return NextResponse.json({
        success: true,
        message: 'Transcript generated successfully',
        transcript: newTranscript
      });
    }
  } catch (error) {
    console.error('Error generating transcript:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to generate transcript' },
      { status: 500 }
    );
  }
}
