import Link from "next/link";

const notFoundPage = () => {
  return (
    <section className="fix-height text-center pt-10">
      <h1 className="font-black text-5xl">404 </h1>
      <p className="font-semibold text-3xl text-gray-400 mt-3 ">
        Page not found
      </p>
      <Link className="text-blue-600 underline text-[14px]" href={"/"}>
        go to home page
      </Link>
    </section>
  );
};

export default notFoundPage;
