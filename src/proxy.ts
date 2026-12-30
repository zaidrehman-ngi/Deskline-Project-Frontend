import { NextResponse, type NextRequest } from "next/server";
import { TOKEN_COOKIE } from "@/lib/auth-cookie";

function isExpired(token: string) {
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const { exp } = JSON.parse(atob(payload));
    return typeof exp !== "number" || exp * 1000 <= Date.now();
  } catch {
    return true;
  }
}

export function proxy(request: NextRequest) {
  const token = request.cookies.get(TOKEN_COOKIE)?.value;
  const hasToken = token ? !isExpired(token) : false;
  const { pathname } = request.nextUrl;

  const isProtected =
    pathname.startsWith("/tickets") ||
    pathname.startsWith("/assistant") ||
    pathname.startsWith("/admin");

  if (!hasToken && isProtected) {
    const response = NextResponse.redirect(new URL("/login", request.url));
    if (token) {
      response.cookies.delete(TOKEN_COOKIE);
    }
    return response;
  }

  if (hasToken && (pathname === "/login" || pathname === "/register")) {
    return NextResponse.redirect(new URL("/tickets", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/tickets/:path*",
    "/assistant",
    "/admin/:path*",
    "/login",
    "/register",
  ],
};
