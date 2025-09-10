"use client";

import { DOMAIN } from "@/utils/constant";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

interface DeleteCommentButton {
  commentId: number;
}
const DeleteCommentButton = ({ commentId }: DeleteCommentButton) => {
  const router = useRouter();
  const DeleteComeentHandler = async () => {
    try {
      await axios.delete(`${DOMAIN}/api/comments/${commentId}`);
      router.refresh();
      toast.success("the Comments Deleted Success");
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <button
      onClick={DeleteComeentHandler}
      className="bg-red-600 p-2 text-white  rounded-lg inline-block py-1 px-2 cursor-pointer "
    >
      Delete
    </button>
  );
};

export default DeleteCommentButton;
