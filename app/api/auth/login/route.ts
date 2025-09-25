import { NextRequest, NextResponse } from 'next/server';
import { users } from '../../../../lib/mockData';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();
    
    // Find user with matching email and password
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Invalid email or password' },
        { status: 401 }
      );
    }
    
    // In a real app, we would generate a JWT token here
    // For this mock, we'll just return the user without the password
    const { password: _, ...userWithoutPassword } = user;
    
    return NextResponse.json({
      success: true,
      message: 'Login successful',
      user: userWithoutPassword,
      token: 'mock-jwt-token'
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: 'An error occurred during login' },
      { status: 500 }
    );
  }
}
