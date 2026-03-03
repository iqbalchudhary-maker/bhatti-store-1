import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Default export sabse behtar tareeqa hai Next.js ko samjhane ka
export default function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const isLoggedIn = request.cookies.get('isLoggedIn')?.value;

  // Terminal mein check karne ke liye
  console.log("-----------------------------------------");
  console.log("Path:", path);
  console.log("Is Logged In:", isLoggedIn);

  if (path.startsWith('/dashboard')) {
    if (!isLoggedIn || isLoggedIn !== "true") {
      console.log("REDIRECTING TO LOGIN...");
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

// Matcher ko thora aur broad kar dete hain
export const config = {
  matcher: ['/dashboard/:path*', '/dashboard'],
}