import Link from "next/link";

interface PaginationProps {
  route: string;
  pages: number;
  pageNumber: number;
}

const Pagination = ({ route, pages, pageNumber }: PaginationProps) => {
  let pagesArray: number[] = [];
  for (let i = 1; i <= pages; i++) {
    pagesArray.push(i);
  }
  const next = pageNumber + 1;
  const prev = pageNumber - 1;
  return (
    <div className="flex items-center justify-center mt-2 mb-10 ">
      {pageNumber !== 1 ? (
        <Link
          href={`${route}?pageNumber=${prev}`}
          className="
        border border-gray-700 text-gray-700 py-1 px-3 font-bold text-xl cursor-pointer hover:bg-gray-200 transition
      "
        >
          prev
        </Link>
      ) : (
        <span
          className="
        border border-gray-300 text-gray-400 py-1 px-3 font-bold text-xl cursor-not-allowed bg-gray-100
      "
          aria-disabled="true"
        >
          prev
        </span>
      )}
      {pagesArray.map((page) => (
        <Link
          href={`${route}?pageNumber=${page}`}
          className={`${
            pageNumber === page ? "bg-gray-600 text-white " : ""
          } border border-gray-700 text-gray-700 py-1 px-3 font-bold text-xl cursor-pointer hover:bg-gray-200 transition`}
          key={page}
        >
          {page}
        </Link>
      ))}
      {pageNumber !== pages ? (
        <Link
          href={`${route}?pageNumber=${next}`}
          className="border border-gray-700 text-gray-700 py-1 px-3 font-bold text-xl cursor-pointer hover:bg-gray-200 transition"
        >
          next
        </Link>
      ) : (
        <span
          className="border border-gray-300 text-gray-400 py-1 px-3 font-bold text-xl cursor-not-allowed bg-gray-100"
          aria-disabled="true"
        >
          next
        </span>
      )}
    </div>
  );
};

export default Pagination;
