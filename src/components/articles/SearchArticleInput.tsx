"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

const SearchArticleInput = () => {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const formSubmitHandler = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ search });
    router.push(`/articles/search?searchText=${search}`);
  };

  return (
    <form onSubmit={formSubmitHandler} className="my-5 w-full md:w-2/3 m-auto">
      <input
        className="w-full p-3 rounded text-xl bg-amber-50 border-none text-gray-900"
        type="search"
        placeholder="search for article"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </form>
  );
};

export default SearchArticleInput;
