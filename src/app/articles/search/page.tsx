import { getArticlesBySearch } from "@/apiCalls/apiArticleCall";
import ArticleItem from "@/components/articles/ArticleItem";
import { Article } from "@/generated/prisma";

const ArticleSearch = async ({
  searchParams,
}: {
  searchParams: Promise<{ searchText: string }>;
}) => {
  const { searchText } = await searchParams;
  const articles: Article[] = await getArticlesBySearch(searchText);
  console.log(articles);
  return (
    <section className="fix-height container m-auto px-5">
      {articles.length === 0 ? (
        <h2 className="text-center text-red-600 text-3xl my-5">
          No articles found
        </h2>
      ) : (
        <>
          {" "}
          <h1 className="text-2xl font-bold">
            search by
            <span className="ms-1 text-green-700 text-3xl font-bold">
              {searchText}
            </span>
          </h1>
          <div className="flex items-center justify-center flex-wrap gap-5 mt-5">
            {articles.map((item) => (
              <ArticleItem key={item.id} article={item} />
              // <span>{item}</span>
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default ArticleSearch;
