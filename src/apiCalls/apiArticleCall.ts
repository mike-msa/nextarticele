import { Article } from "@/generated/prisma";
import { DOMAIN } from "@/utils/constant";
import { SingleArticle } from "@/utils/types";
export async function getArticles(
  pageNumber: string | undefined
): Promise<Article[]> {
  const response = await fetch(
    `${DOMAIN}/api/articles?pageNumber=${pageNumber}`
  );

  if (!response.ok) {
    throw new Error("failed to fetch articles");
  }

  return response.json();
}
export async function getArticlesCount(): Promise<number> {
  const response = await fetch(`${DOMAIN}/api/articles/count`);

  if (!response.ok) {
    throw new Error("failed to fetch articles count");
  }

  const { count } = (await response.json()) as { count: number };
  return count;
}

export async function getArticlesBySearch(
  searchText: string
): Promise<Article[]> {
  const response = await fetch(
    `${DOMAIN}/api/articles/search?searchText=${searchText}`
  );

  if (!response.ok) {
    throw new Error("failed to fetch articles");
  }

  return response.json();
}

export async function getSingleArticle(
  articelId: string
): Promise<SingleArticle> {
  const resp = await fetch(`${DOMAIN}/api/articles/${articelId}`);
  if (!resp.ok) {
    throw new Error("error to fetch article");
  }
  return resp.json();
}
