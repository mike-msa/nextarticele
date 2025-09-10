import { cookies } from "next/headers";
import { verifyTokenForPage } from "@/utils/verifyToken";
import { redirect } from "next/navigation";
import { Article } from "@/generated/prisma";
import Link from "next/link";
import { getArticles, getArticlesCount } from "@/apiCalls/apiArticleCall";
import { ARTICLE_PER_PAGE } from "@/utils/constant";
import Pagination from "@/components/articles/Pagination";
import DeleteArticleButton from "./DeleteArticleButton";

// interface adminPageArticleTableProps {
//   searchParams: { pageNumber: string };
// }

const AdminArticlestable = async ({
  searchParams,
}: {
  searchParams: Promise<{ pageNumber: string }>;
}) => {
  const { pageNumber } = await searchParams;
  const tokenPage = await cookies();
  const token = tokenPage.get("jwtToken")?.value;
  if (!token) {
    redirect("/");
  }

  const payload = verifyTokenForPage(token);
  if (payload?.isAdmin === false) {
    redirect("/");
  }
  const articles: Article[] = await getArticles(pageNumber);
  const articlesCount: number = await getArticlesCount();
  const pages = Math.ceil(articlesCount / ARTICLE_PER_PAGE);

  return (
    <section className="p-5">
      <h1 className="mb-7 text-2xl font-semibold text-gray-700">Articles</h1>
      <table className="Ttable w-full text-left ">
        <thead className="border-t-2 border-b-2 border-gray-500 lg:text-xl">
          <tr>
            <th className="p-1 lg:p-2">Title</th>
            <th className="hidden lg:inline-block">Created At</th>
            <th className="">Actions</th>
            <th className="hidding lg:inline-block"></th>
          </tr>
        </thead>
        <tbody>
          {articles.map((article) => (
            <tr key={article.id} className="border-b border-t border-gray-300">
              <td className="p-3 text-gray-700">{article.title}</td>
              <td className="hidden lg:inline-block to-gray-700 font-normal p-3">
                {new Date(article.createAt).toDateString()}
              </td>
              <td className="p-3">
                <Link
                  className="bg-green-600 cursor-pointer text-white rounded-lg py-1 px-2 inline-block text-center mb-2 me-2 lg:me3 hover:bg-green-800 transition"
                  href={`/admin/articles-table/edit/${article.id}`}
                >
                  Edit
                </Link>
                <DeleteArticleButton articleId={article.id} />
                {/* <button
                  className="bg-red-600 cursor-pointer text-white rounded-lg py-1 px-2 inline-block text-center mb-2 me-2 lg:me3 hover:bg-red-800 transition"
                  onClick={() => deleteArticle(article.id)}
                >
                  Delete
                </button> */}
              </td>
              <td className="hidden lg:inline-block p-3">
                <Link
                  className="text-white bg-blue-600 rounded-lg p-2 hover:bg-blue-700"
                  href={`/articles/${article.id}`}
                >
                  Read More
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination
        pages={pages}
        pageNumber={+pageNumber}
        route={"/admin/articles-table"}
      />
    </section>
  );
};

export default AdminArticlestable;
