
import { NextResponse } from 'next/server';

export async function GET() {
  // Simulate fetching data from external APIs (YouTube, Instagram, TikTok, Meta)
  // In a real production environment, you would use fetch() with your API keys here.
  const simulatedData = {
    youtube: 524000,
    instagram: 328500,
    tiktok: 1350000,
    facebook: 102000
  };

  return NextResponse.json(simulatedData);
}
