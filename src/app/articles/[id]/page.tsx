import { getSingleArticle } from "@/apiCalls/apiArticleCall";
import AddCommentForm from "@/components/comments/AddCommentForm";
import CommentItem from "@/components/comments/CommentItem";
import { SingleArticle } from "@/utils/types";
import { cookies } from "next/headers";
import { verifyTokenForPage } from "@/utils/verifyToken";

const SingleArticlePage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const tokenString = await cookies();
  const token = tokenString.get("jwtToken")?.value || "";
  const payload = verifyTokenForPage(token);
  const { id } = await params;

  const article: SingleArticle = await getSingleArticle(id);

  return (
    <section className="container fix-height  m-auto w-full px-5 pt-8 md:w-3/4">
      <div className="bg-white p-7 mb-7 rounded-lg">
        <h1 className="text-3xl font-bold text-gray-700 mb-2">
          {article.title}
        </h1>
        <p className="text-gray-400 text-xl mt-5">
          {new Date(article.createAt).toDateString()}
        </p>
        <p>{article.description}</p>
      </div>
      <div>
        {payload ? (
          <AddCommentForm articleId={article.id} />
        ) : (
          <p className="text-gray-500 text-center">
            log in if you want to add a Comment
          </p>
        )}
      </div>
      <h4 className="text-xl text-gray-800 ps-1 font-semibold mb-2 mt-7"></h4>
      {article.comments.map((comment) => (
        <CommentItem key={comment.id} comment={comment} userId={payload?.id} />
      ))}
    </section>
  );
};

export default SingleArticlePage;
