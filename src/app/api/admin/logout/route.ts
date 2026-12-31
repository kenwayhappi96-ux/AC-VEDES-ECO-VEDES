import { NextResponse } from "next/server";
import {
  getSessionCookieOptions,
  validateCsrfRequest,
} from "@/lib/admin-auth";

export async function POST(req: Request) {
  const noStore = { "Cache-Control": "no-store" };

  if (!(await validateCsrfRequest(req))) {
    return NextResponse.json(
      { error: "Requête invalide." },
      { status: 403, headers: noStore }
    );
  }

  const res = NextResponse.json({ ok: true }, { status: 200, headers: noStore });
  res.cookies.set({
    ...getSessionCookieOptions(),
    value: "",
    maxAge: 0,
  });
  return res;
}
