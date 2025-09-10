import Link from "next/link";
import { Article } from "@/generated/prisma";

interface ArticleItemsProps {
  article: Article;
}

const ArticleItem = ({ article }: ArticleItemsProps) => {
  return (
    <div className="p-5 rounded-lg my-1 border-1 shadow-lg border-gray-400 hover:bg-slate-200 w-full md:w-2/5 lg:w-1/4">
      <h3 className="text-xl font-bold text-gray-900 line-clamp-1">
        {article.title}
      </h3>
      <p className="my-2 text-xl text-gray-700 p-1 line-clamp-1">
        {article.description}
      </p>
      <Link
        className="text-[14px] bg-purple-700 hover:bg-purple-800 w-full block text-center text-white rounded-lg"
        href={`/articles/${article.id}`}
      >
        read more
      </Link>
    </div>
  );
};

export default ArticleItem;
