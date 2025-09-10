import prisma from "@/utils/db";
import { LoginUser } from "@/utils/ditos";
import { userSchema } from "@/utils/vildationsSchema";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

import { setCookie } from "@/utils/jwtToken";
import { jwtPayload } from "@/utils/types";

export async function POST(requset: NextRequest) {
  try {
    const body = (await requset.json()) as LoginUser;

    const validation = userSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: {
        email: body.email,
      },
    });
    if (!user) {
      return NextResponse.json(
        { message: "ther is no user with this email, create a new account" },
        { status: 400 }
      );
    }

    const IsmatchPassword = await bcrypt.compare(body.password, user.password);
    if (!IsmatchPassword) {
      return NextResponse.json(
        { message: "invaled Password or email" },
        { status: 400 }
      );
    }
    const jwtPayload: jwtPayload = {
      id: user.id,
      username: user.username,
      isAdmin: user.isAdmin,
    };
    const cookie = setCookie(jwtPayload);

    return NextResponse.json(
      { message: "Authenticated" },
      {
        headers: {
          "Set-Cookie": cookie,
        },
        status: 200,
      }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "the user is already registerd" },
      { status: 500 }
    );
  }
}
