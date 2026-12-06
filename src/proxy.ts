import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const modes = url.searchParams.getAll("mode");
  if (modes.length === 0) return NextResponse.next();

  if (modes.length !== 1 || modes[0] !== "tourist") {
    return NextResponse.rewrite(new URL("/_not-found", url), { status: 404 });
  }

  url.searchParams.delete("mode");
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: "/trip",
};
