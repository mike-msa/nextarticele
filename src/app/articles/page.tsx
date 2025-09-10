import { getArticles, getArticlesCount } from "@/apiCalls/apiArticleCall";
import ArticleItem from "@/components/articles/ArticleItem";
import Pagination from "@/components/articles/Pagination";
import SearchArticleInput from "@/components/articles/SearchArticleInput";
import { Article } from "@/generated/prisma";
import { ARTICLE_PER_PAGE } from "@/utils/constant";

// interface articlesPagesProps {
//   searchParams: {
//     pageNumber: string;
//   };
// }
const Articles = async ({
  searchParams,
}: {
  searchParams: Promise<{ pageNumber: string }>;
}) => {
  const { pageNumber } = await searchParams;

  const articles: Article[] = await getArticles(pageNumber);
  const count: number = await getArticlesCount();

  const pages = Math.ceil(count / ARTICLE_PER_PAGE);
  return (
    <section className="container m-auto px-5">
      <SearchArticleInput />
      <div className="flex justify-center items-center flex-wrap gap-7">
        {articles.map((item) => (
          <ArticleItem article={item} key={item.id} />
        ))}
      </div>
      <Pagination
        pageNumber={parseInt(pageNumber)}
        pages={pages}
        route="/articles"
      />
    </section>
  );
};

export default Articles;
