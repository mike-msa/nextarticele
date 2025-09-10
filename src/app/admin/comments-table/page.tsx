import { cookies } from "next/headers";
import { verifyTokenForPage } from "@/utils/verifyToken";
import { redirect } from "next/navigation";
import { Comment } from "@/generated/prisma";

import { DOMAIN } from "@/utils/constant";
import { getAllComments } from "@/apiCalls/apiAdminCall";
import DeleteCommentButton from "./DeleteCommentButton";

const AdminCommentsTable = async () => {
  const tokenPage = await cookies();
  const token = tokenPage.get("jwtToken")?.value;
  if (!token) {
    redirect("/");
  }

  const payload = verifyTokenForPage(token);
  if (payload?.isAdmin === false) {
    redirect("/");
  }
  const comments: Comment[] = await getAllComments(token);
  return (
    <section className="p-5">
      <h1 className="mb-7 font-semibold text-gray-700 ">Comments</h1>
      <table className="table w-full text-left">
        <thead className="border-t-2 border-b-2 border-gray-500 lg:text-xl">
          <tr>
            <th className="p-2">Comment</th>
            <th className="hidden lg:inline-block p-3">Created At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {comments.map((comment) => (
            <tr className="p" key={comment.id}>
              <td className="p-2 text-gray-700">{comment.text}</td>
              <td className="p-2 text-gray-700 hidden lg:inline-block">
                {new Date(comment.createAt).toDateString()}
              </td>
              <td className="p-2">
                <DeleteCommentButton commentId={comment.id} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};
export default AdminCommentsTable;
