const artSkilton = [1, 2, 3, 4, 5, 6];

const Loading = () => {
  return (
    <section className="fix-height container m-auto px-5 animate-pulse">
      <div className="my-5 w-full md:w-2/3 m-auto bg-gray-300 h-12 rounded"></div>
      <div className="flex justify-center items-center flex-wrap gap-7">
        {artSkilton.map((item) => (
          <div
            key={item}
            className="p-5 rounded-lg my-1 w-full md:w-2/5 lg:w-1/4"
          >
            <h3 className="text-xl font-blod bg-gray-200 line-clamp-1 h-8"></h3>
            <p className="my-2 text-xl bg-gray-200  h-8"></p>
            <div className="text-[14px] bg-gray-400 h-8 w-full block text-center rounded-lg"></div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center mt-2 mb-10 ">
        <div className="bg-gray-300 w-[250] rounded-sm h-8"></div>
      </div>
    </section>
  );
};

export default Loading;
