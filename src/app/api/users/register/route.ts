import prisma from "@/utils/db";
import { RegisterUser } from "@/utils/ditos";
import { registerSchema } from "@/utils/vildationsSchema";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

import { generatToken, setCookie } from "@/utils/jwtToken";
import { jwtPayload } from "@/utils/types";

export async function POST(requset: NextRequest) {
  try {
    const body = (await requset.json()) as RegisterUser;
    const validation = registerSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ message: validation.error.issues[0].message });
    }
    const user = await prisma.user.findUnique({ where: { email: body.email } });
    if (user) {
      return NextResponse.json(
        { message: "the user is already registerd" },
        { status: 500 }
      );
    }

    const salt = await bcrypt.genSalt(10);
    const HashedPassword = await bcrypt.hash(body.password, salt);

    const NewUser = await prisma.user.create({
      data: {
        username: body.username,
        email: body.email,
        password: HashedPassword,
      },
      select: {
        username: true,
        id: true,
        isAdmin: true,
      },
    });
    const jwtPayload: jwtPayload = {
      id: NewUser.id,
      isAdmin: NewUser.isAdmin,
      username: NewUser.username,
    };
    const cookie = setCookie(jwtPayload);

    return NextResponse.json(
      { ...NewUser, message: "authenticated & registred" },
      {
        headers: { "Set-Cookie": cookie },
        status: 201,
      }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "internal server error" },
      { status: 500 }
    );
  }
}
