"use client";

import { Article } from "@/generated/prisma";
import { DOMAIN } from "@/utils/constant";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "react-toastify";

interface EditArticleFormProps {
  article: Article;
}

const EditArticleForm = ({ article }: EditArticleFormProps) => {
  const router = useRouter();
  const [title, setTitle] = useState(article.title);
  const [description, setDesc] = useState(article.description);

  const formSubmitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title == "") return toast.error("title is required");
    if (description == "") return toast.error("desc is required");
    try {
      await axios.put(`${DOMAIN}/api/articles/${article.id}`, {
        title,
        description,
      });
      toast.success("Article Updated successfully");
      //   router.refresh();
      router.replace("/admin/articles-table?pageNumber=1");
      setTitle("");
      setDesc("");
    } catch (error: any) {
      toast.error(error?.response?.data.message);
      console.log(error);
    }
  };

  return (
    <form onSubmit={formSubmitHandler} className="flex flex-col">
      <input
        className="mb-4 rounded border-gray-400 bg-white border p-2 text-xl"
        type="title"
        placeholder="enter ur title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="mb-4 p-2 text-xl bg-white  rounded resize-none"
        rows={5}
        placeholder="Enter article Desc"
        value={description}
        onChange={(e) => setDesc(e.target.value)}
      ></textarea>
      <button
        className="text-2xl text-white bg-blue-800 p-2 rounded-lg font-bold cursor-pointer"
        type="submit"
      >
        Edit
      </button>
    </form>
  );
};

export default EditArticleForm;
