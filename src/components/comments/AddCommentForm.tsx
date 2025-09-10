"use client";

import { DOMAIN } from "@/utils/constant";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "react-toastify";

interface addCommentFormProps {
  articleId: number;
}

const AddCommentForm = ({ articleId }: addCommentFormProps) => {
  const router = useRouter();
  const [text, setText] = useState("");

  const formSubmitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    if (text === "") return toast.error("please write somthing");
    try {
      await axios.post(`${DOMAIN}/api/comments`, { text, articleId });
      router.refresh();
      setText("");
    } catch (error: any) {
      toast.error(error?.response?.data.message);
      console.log(error, "error from add comment form");
    }
  };

  return (
    <form onSubmit={formSubmitHandler}>
      <input
        className="rounded-lg text-xl p-2 w-full bg-white focus:shadow-md"
        type="text"
        placeholder="add acomment .."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        className="bg-green-700 text-white mt-2 p-1 w-min text-xl rounded-lg hover:bg-green-900 transition"
        type="submit"
      >
        Comment
      </button>
    </form>
  );
};

export default AddCommentForm;
