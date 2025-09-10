import prisma from "@/utils/db";
import { CreatComment } from "@/utils/ditos";
import { verifyToken } from "@/utils/verifyToken";
import { createCommentSchema } from "@/utils/vildationsSchema";
import { NextRequest, NextResponse } from "next/server";

export async function POST(requset: NextRequest) {
  try {
    const user = verifyToken(requset);
    if (!user) {
      return NextResponse.json(
        { message: "you not allowed , access denied" },
        { status: 401 }
      );
    }
    const body = (await requset.json()) as CreatComment;

    const validation = createCommentSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: validation.error.issues[0].message },
        { status: 400 }
      );
    }
    const newComment = await prisma.comment.create({
      data: {
        text: body.text,
        articleId: body.articleId,
        userId: user.id,
      },
    });
    return NextResponse.json(newComment, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: "internal server errror" },
      { status: 500 }
    );
  }
}

export async function GET(requset: NextRequest) {
  try {
    const user = verifyToken(requset);
    if (user === null || user.isAdmin === false) {
      return NextResponse.json(
        { message: "only admin, access denied" },
        { status: 403 }
      );
    }

    const comment = await prisma.comment.findMany();
    return NextResponse.json(comment, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        message: "intrnal server error",
      },
      { status: 500 }
    );
  }
}
