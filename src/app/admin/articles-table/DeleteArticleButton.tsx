"use client";
import { DOMAIN } from "@/utils/constant";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

interface DeleteArticleButtonProps {
  articleId: number;
}
const DeleteArticleButton = ({ articleId }: DeleteArticleButtonProps) => {
  const router = useRouter();
  const DeleteArticleHandler = async () => {
    try {
      if (confirm("Are you sure you want to delete this article?")) {
        await axios.delete(`${DOMAIN}/api/articles/${articleId}`);
        router.refresh();
        toast.success("Article deleted successfully");
      }
    } catch (error: any) {
      toast.error(error?.response?.data.message);
    }
  };
  return (
    <button
      onClick={DeleteArticleHandler}
      className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
    >
      Delete
    </button>
  );
};
export default DeleteArticleButton;
