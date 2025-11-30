import { NextResponse } from 'next/server';

// Proxy handler for competition API requests
export async function POST(request, { params }) {
  try {
    const { action } = params;
    const body = await request.json();
    
    // Forward request to Node.js backend
    const backendUrl = process.env.BACKEND_API_URL || 'http://localhost:5000';
    const response = await fetch(`${backendUrl}/api/competition/${action}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    
    const data = await response.json();
    
    return NextResponse.json(data);
  } catch (error) {
    console.error('API proxy error:', error);
    return NextResponse.json(
      { success: false, message: 'API proxy error', error: error.message },
      { status: 500 }
    );
  }
}

export async function GET(request, { params }) {
  try {
    const { id, action } = params;
    
    // Forward request to Node.js backend
    const backendUrl = process.env.BACKEND_API_URL || 'http://localhost:5000';
    const response = await fetch(`${backendUrl}/api/competition/${id}/${action}`);
    
    const data = await response.json();
    
    return NextResponse.json(data);
  } catch (error) {
    console.error('API proxy error:', error);
    return NextResponse.json(
      { success: false, message: 'API proxy error', error: error.message },
      { status: 500 }
    );
  }
}