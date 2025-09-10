import { NextRequest, NextResponse } from "next/server";
import prisma from "@/utils/db";
import { verifyToken } from "@/utils/verifyToken";
import { userUpdate } from "@/utils/ditos";
import bcrypt from "bcryptjs";
import { UpdateregisterSchema } from "@/utils/vildationsSchema";

export async function DELETE(
  requset: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const user = await prisma.user.findUnique({
      where: {
        id: parseInt(id),
      },
    });

    if (!user) {
      return NextResponse.json(
        {
          message: "user not found",
        },
        { status: 404 }
      );
    }

    const userFromtokrn = verifyToken(requset);

    if (userFromtokrn !== null && userFromtokrn.id === user.id) {
      await prisma.user.delete({
        where: {
          id: parseInt(id),
        },
      });
      return NextResponse.json(
        {
          message: "your account has been deleted",
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        message: "you can't delete this accoute, forbedden",
      },
      { status: 500 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        message: "intrnal server error",
      },
      { status: 500 }
    );
  }
}

export async function GET(
  requset: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const user = await prisma.user.findUnique({
      where: {
        id: parseInt(id),
      },
      select: {
        id: true,
        username: true,
        isAdmin: true,
        createAt: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { message: "the user not found" },
        { status: 404 }
      );
    }

    const userFromtokrn = verifyToken(requset);
    if (userFromtokrn === null || userFromtokrn.id !== user.id) {
      return NextResponse.json(
        { message: "you not allowed, access denied" },
        { status: 403 }
      );
    }
    return NextResponse.json(user, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "internal server error" },
      { status: 500 }
    );
  }
}

export async function PUT(
  requset: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const user = await prisma.user.findUnique({
      where: {
        id: parseInt(id),
      },
    });

    if (!user) {
      return NextResponse.json(
        { message: "the user not foundيبيبسيبسيب" },
        { status: 404 }
      );
    }

    const userFromtokrn = verifyToken(requset);
    if (userFromtokrn === null || userFromtokrn.id !== user.id) {
      return NextResponse.json(
        { message: "you not allowed, access denied" },
        { status: 403 }
      );
    }

    const body = (await requset.json()) as userUpdate;
    const validation = UpdateregisterSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(validation.error.issues[1].message, {
        status: 400,
      });
    }

    if (body.password) {
      // if (body.password.length < 6) {
      //   return NextResponse.json(
      //     { message: "password should be at least 6 char" },
      //     { status: 400 }
      //   );
      // }
      const salt = await bcrypt.genSalt(10);

      body.password = await bcrypt.hash(body.password, salt);
    }

    const userUpdate = await prisma.user.update({
      where: {
        id: parseInt(id),
      },
      data: {
        username: body.username,
        email: body.email,
        password: body.password,
      },
    });
    const { password, ...other } = userUpdate;
    return NextResponse.json({ ...other }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "internal server error" },
      { status: 500 }
    );
  }
}
