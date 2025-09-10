import AddArticleForm from "./AddArticleForm";
import { cookies } from "next/headers";
import { verifyTokenForPage } from "@/utils/verifyToken";
import { redirect } from "next/navigation";

const AdminPage = async () => {
  const tokenPage = await cookies();
  const token = tokenPage.get("jwtToken")?.value;
  if (!token) {
    redirect("/");
  }

  const payload = verifyTokenForPage(token);
  if (payload?.isAdmin === false) {
    redirect("/");
  }
  return (
    <div className="fix-height flex items-center justify-center px-5 lg:px-20">
      <div className="shadow p-4 bg-purple-200 rounded w-full">
        <h2 className="text-xl text-gray-700 mb-4 font-semibold">
          Add New Article
        </h2>
        <AddArticleForm />
      </div>
    </div>
  );
};

export default AdminPage;
