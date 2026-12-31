import { NextResponse } from "next/server";
import { generateCsrfToken, getCsrfCookieOptions } from "@/lib/admin-auth";

export async function GET() {
  const token = generateCsrfToken();
  const res = NextResponse.json(
    { csrfToken: token },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
  res.cookies.set({
    ...getCsrfCookieOptions(),
    value: token,
  });
  return res;
}
