"use client";

import Link from "next/link";

interface ErrorPageProps {
  error: Error;
  reset: () => void;
}

const ArticleErrorPage = ({ error, reset }: ErrorPageProps) => {
  return (
    <div className="text-center pt-7">
      <p className="text-red-700 font-semibold">
        some thing went wroing from article page
      </p>
      <h3>Error Message: {error.message}</h3>

      <Link className="text-blue-700 block underline" href={"/"}>
        go to Homepage
      </Link>
      <button
        onClick={() => reset()}
        className="p-2 hover:bg-blue-700 cursor-pointer rounded-2xl bg-blue-400 text-white"
      >
        try again
      </button>
    </div>
  );
};

export default ArticleErrorPage;
