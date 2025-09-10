import { NextRequest, NextResponse } from "next/server";

export function middleware(requset: NextRequest) {
  const authToken = requset.cookies.get("jwtToken");
  const cookie = authToken?.value as string;
  console.log(requset.nextUrl.pathname);
  if (!cookie) {
    if (requset.nextUrl.pathname.startsWith("/api/users/profile")) {
      return NextResponse.json(
        {
          message: "no token provied, acces denied from middleware",
        },
        { status: 401 }
      );
    }
  } else {
    if (
      requset.nextUrl.pathname === "/login" ||
      requset.nextUrl.pathname === "/register"
    ) {
      console.log(new URL("/", requset.url), "from middleware", requset.url);
      return NextResponse.redirect(new URL("/", requset.url));
    }
  }
}
export const config = {
  matcher: ["/api/users/profile/:path*", "/login", "/register"],
};
