import { NextRequest, NextResponse } from 'next/server';

// Define protected routes
const adminRoutes = ['/admin'];
const userRoutes = ['/student'];

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    // Get user from cookies (assume JSON string with 'role')
    const userCookie = request.cookies.get('user')?.value;
    let user = null;
    try {
        if (userCookie) user = JSON.parse(userCookie);
    } catch (e) {
        user = null;
    }

    // If accessing admin route
    if (adminRoutes.some(route => pathname.startsWith(route))) {
        if (!user) {
            // Not signed in
            return NextResponse.redirect(new URL('/login', request.url));
        }
        if (user.role !== 'admin') {
            // Not admin
            return NextResponse.redirect(new URL('/', request.url));
        }
    }

    // If accessing user route
    if (userRoutes.some(route => pathname.startsWith(route))) {
        if (!user) {
            // Not signed in
            return NextResponse.redirect(new URL('/login', request.url));
        }
        if (user.role === 'admin') {
            // Admins should not access student area
            return NextResponse.redirect(new URL('/admin', request.url));
        }
    }

    // If accessing login or register and already signed in, redirect to home
    if ((pathname === '/login' || pathname === '/register') && user) {
        return NextResponse.redirect(new URL('/', request.url));
    }

    // Default: allow
    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*', '/student/:path*', '/login', '/register'],
}; 