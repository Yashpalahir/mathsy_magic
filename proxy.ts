import NextAuth from "next-auth";
import { authConfig } from "@/lib/auth.config";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const { auth } = NextAuth(authConfig);

export async function proxy(request: NextRequest) {
    const session = await auth();
    const { pathname } = request.nextUrl;

    // If not logged in and trying to access protected routes
    if (!session) {
        if (
            pathname.startsWith("/admin") ||
            pathname.startsWith("/tutor") ||
            pathname.startsWith("/student")
        ) {
            return NextResponse.redirect(new URL("/login", request.url));
        }
        return NextResponse.next();
    }

    const role = session.user.role;

    // Role-based access control
    if (pathname.startsWith("/admin") && role !== "ADMIN") {
        return NextResponse.redirect(new URL(getDashboardUrl(role), request.url));
    }
    if (pathname.startsWith("/tutor") && role !== "TUTOR") {
        return NextResponse.redirect(new URL(getDashboardUrl(role), request.url));
    }
    if (pathname.startsWith("/student") && role !== "STUDENT") {
        return NextResponse.redirect(new URL(getDashboardUrl(role), request.url));
    }

    // Redirect login page if already authenticated
    if (pathname === "/login") {
        return NextResponse.redirect(new URL(getDashboardUrl(role), request.url));
    }

    return NextResponse.next();
}

function getDashboardUrl(role: string) {
    switch (role) {
        case "ADMIN": return "/admin";
        case "TUTOR": return "/tutor";
        case "STUDENT": return "/student";
        default: return "/login";
    }
}

export const config = {
    matcher: ["/admin/:path*", "/tutor/:path*", "/student/:path*", "/login"],
};
