import { NextRequest, NextResponse } from "next/server";
import { UpdateArticle } from "@/utils/ditos";
import prisma from "@/utils/db";
import { verifyToken } from "@/utils/verifyToken";

export async function GET(
  requset: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const article = await prisma.article.findUnique({
      where: { id: parseInt(id) },
      include: {
        comments: {
          include: {
            user: {
              select: {
                username: true,
              },
            },
          },
          orderBy: {
            createAt: "desc",
          },
        },
      },
    });
    if (!article) {
      return NextResponse.json(
        { message: "article not Found" },
        { status: 404 }
      );
    }
    return NextResponse.json(article, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        message: "intrnal server error",
      },
      { status: 500 }
    );
  }
}

export async function PUT(
  requset: NextRequest,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  }
) {
  try {
    const user = verifyToken(requset);
    if (user === null || user.isAdmin === false) {
      // if user is not admin
      return NextResponse.json(
        {
          message:
            "you are not authorized to update article, only admin can do this",
        },
        { status: 401 }
      );
    }
    const { id } = await params;
    const article = await prisma.article.findUnique({
      where: {
        id: parseInt(id),
      },
    });
    if (!article) {
      return NextResponse.json(
        { message: "article not Found" },
        { status: 404 }
      );
    }

    const body = (await requset.json()) as UpdateArticle;
    const UpdatedArtilce = await prisma.article.update({
      where: {
        id: parseInt(id),
      },

      data: {
        title: body.title,
        description: body.description,
      },
    });

    return NextResponse.json(UpdatedArtilce, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        message: "intrnal server error",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  requset: NextRequest,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  }
) {
  try {
    const user = verifyToken(requset);
    if (user === null || user.isAdmin === false) {
      // if user is not admin
      return NextResponse.json(
        {
          message:
            "you are not authorized to delete article, only admin can do this",
        },
        { status: 401 }
      );
    }
    const { id } = await params;
    const article = await prisma.article.delete({
      where: {
        id: parseInt(id),
      },
    });
    if (!article) {
      return NextResponse.json(
        { message: "article not Found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "article Deleted" }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        message: "intrnal server error",
      },
      { status: 500 }
    );
  }
}
