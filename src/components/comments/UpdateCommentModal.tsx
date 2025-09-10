"use client";
import { useState, Dispatch, SetStateAction, FormEvent } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { DOMAIN } from "@/utils/constant";

interface UpdateCommentModalProps {
  setOpen: Dispatch<SetStateAction<boolean>>;
  text: string;
  commentId: number;
}

export const UpdateCommentModal = ({
  setOpen,
  text,
  commentId,
}: UpdateCommentModalProps) => {
  const [commentUpdateText, setCommentUpdateText] = useState(text);
  const router = useRouter();

  const formSunmitHandler = async (e: FormEvent) => {
    e.preventDefault();
    if (commentUpdateText === "")
      return toast.error("please write somthing...");
    try {
      await axios.put(`${DOMAIN}/api/comments/${commentId}`, {
        text: commentUpdateText,
      });
      //   toast.success("Comment updated successfully");
      router.refresh();
      setOpen(false);
    } catch (error: any) {
      toast.error(error?.response?.data.message);
      console.log(error, "error from update comment modal");
    }
  };

  return (
    <div className="fixed top-0 left-0 z-50 bottom-0 right-0 flex justify-center items-center  bg-black bg-opacity-40">
      <div className="w-11/12 lg:w-2/4 bg-white rounded-lg p-4">
        <div className="flex justify-end items-center">
          <IoMdCloseCircleOutline
            onClick={() => setOpen(false)}
            className=" mb-4 text-red-500 cursor-pointer text-3xl"
          />
        </div>
        <form onSubmit={formSunmitHandler}>
          <input
            className="text-xl rounded-lg border-1 border-gray-400 p-2 w-full"
            type="text"
            placeholder="Edit Comment..."
            value={commentUpdateText}
            onChange={(e) => setCommentUpdateText(e.target.value)}
          />
          <button
            type="submit"
            className="bg-blue-500 w-full text-white rounded-lg p-2 mt-2"
          >
            Edit
          </button>
        </form>
      </div>
    </div>
  );
};
