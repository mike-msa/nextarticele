import { NextRequest, NextResponse } from "next/server";
import { articleSchema } from "@/utils/vildationsSchema";
import { createArticle } from "@/utils/ditos";

import { Article } from "@/generated/prisma";
import prisma from "@/utils/db";
import { ARTICLE_PER_PAGE } from "@/utils/constant";
import { verifyToken } from "@/utils/verifyToken";

export async function GET(requset: NextRequest) {
  try {
    const pageNumber = requset.nextUrl.searchParams.get("pageNumber") || "1";

    const articles = await prisma.article.findMany({
      skip: ARTICLE_PER_PAGE * (parseInt(pageNumber) - 1),
      take: ARTICLE_PER_PAGE,
      orderBy: {
        createAt: "desc",
      },
    });

    return NextResponse.json(articles, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        message: "intrnal server error",
      },
      { status: 500 }
    );
  }
}

export async function POST(requset: NextRequest) {
  try {
    const user = verifyToken(requset);
    if (user === null || user.isAdmin === false) {
      // if user is not admin
      return NextResponse.json(
        {
          message:
            "you are not authorized to create article, only admin can do this",
        },
        { status: 401 }
      );
    }
    const body = (await requset.json()) as createArticle;

    const validation = articleSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: validation.error.issues[0].message },
        { status: 400 }
      );
    }
    const newArticle: Article = await prisma.article.create({
      data: {
        title: body.title,
        description: body.description,
      },
    });
    return NextResponse.json(newArticle, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        message: "intrnal server error",
      },
      { status: 500 }
    );
  }
}
