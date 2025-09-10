"use client";

import { DOMAIN } from "@/utils/constant";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "react-toastify";

const AddArticleForm = () => {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDesc] = useState("");

  const formSubmitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title == "") return toast.error("title is required");
    if (description == "") return toast.error("desc is required");
    try {
      await axios.post(`${DOMAIN}/api/articles`, { title, description });
      toast.success("Article added successfully");
      router.refresh();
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
        Add
      </button>
    </form>
  );
};

export default AddArticleForm;
