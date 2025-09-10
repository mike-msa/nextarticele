import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(requset: NextRequest) {
  try {
    (await cookies()).delete("jwtToken");
    return NextResponse.json(
      { message: "you are logout out" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "internal SERVER ERROR" },
      { status: 500 }
    );
  }
}
