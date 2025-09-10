import prisma from "@/utils/db";
import { UpdateComment } from "@/utils/ditos";
import { verifyToken } from "@/utils/verifyToken";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const comment = await prisma.comment.findUnique({
      where: { id: parseInt(id) },
    });

    if (!comment) {
      return NextResponse.json(
        { message: "comment not found" },
        { status: 404 }
      );
    }
    const user = verifyToken(request);
    if (user === null || user.id !== comment.userId) {
      return NextResponse.json(
        { message: "accusse denied not allowed to edit this comment" },
        { status: 403 }
      );
    }

    const body = (await request.json()) as UpdateComment;

    const updatedComment = await prisma.comment.update({
      where: { id: parseInt(id) },
      data: {
        text: body.text,
      },
    });
    return NextResponse.json(updatedComment, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "internal server errror" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const comment = await prisma.comment.findUnique({
      where: { id: parseInt(id) },
    });

    if (!comment) {
      return NextResponse.json(
        { message: "comment not found" },
        { status: 404 }
      );
    }
    const user = verifyToken(request);
    if (
      user === null ||
      (user.id !== comment.userId && user.isAdmin === false)
    ) {
      return NextResponse.json(
        { message: "accusse denied not allowed to delete this comment" },
        { status: 403 }
      );
    }
    if (user.isAdmin || user.id === comment.userId) {
      await prisma.comment.delete({
        where: { id: parseInt(id) },
      });
      return NextResponse.json(
        { message: "comment deleted successfully" },
        { status: 200 }
      );
    }

    // return NextResponse.json(
    //   { message: "you are not allowed to delete this comment" },
    //   { status: 403 }
    // );
  } catch (error) {
    return NextResponse.json(
      { message: "internal server errror" },
      { status: 500 }
    );
  }
}
