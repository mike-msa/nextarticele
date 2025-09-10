import Link from "next/link";
import { CgMenuGridR } from "react-icons/cg";
import { MdOutlineArticle } from "react-icons/md";
import { FaRegComments } from "react-icons/fa";

const AdminSidebar = () => {
  return (
    <>
      <Link
        href="/admin"
        className="flex  items-center text-lg lg:text-2xl font-semibold gap-2"
      >
        <CgMenuGridR className="text-3xl " />
        <span className="hidden lg:block">Dashbord</span>
      </Link>
      <ul className="mt-10 flex justify-center items-center flex-col lg:items-start">
        <Link
          className="flex items-center text-xl gap-2 mb-5  lg:border-b border-gray-300 hover:border-yellow-200 hover:text-yellow-200 transition"
          href="/admin/articles-table?pageNumber=1"
        >
          <MdOutlineArticle />
          <span className="hidden lg:block">Articles</span>
        </Link>
        <Link
          className="flex items-center text-xl gap-2 mb-5 lg:border-b border-gray-300 hover:border-yellow-200 hover:text-yellow-200 transition"
          href="/admin/comments-table"
        >
          <FaRegComments />
          <span className="hidden lg:block">Comments</span>
        </Link>
      </ul>
    </>
  );
};

export default AdminSidebar;
