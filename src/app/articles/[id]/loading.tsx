const skls = [1, 2, 3, 4];

const singleArticleLoading = () => {
  return (
    <section className="container fix-height  m-auto w-full px-5 pt-8 md:w-3/4 animate-pluse">
      <div className="bg-gray-200 p-7 mb-7 h-[150px] rounded-lg">
        <h1 className="text-3xl font-bold text-gray-700 mb-2"></h1>
        <p className="text-gray-400 text-xl mt-5"></p>
      </div>
      <div>
        <form>
          <input
            className="rounded-lg text-xl p-2 w-full bg-gray-300 focus:shadow-md"
            type="text"
          />
          <button
            className="bg-gray-300 w-[150px] h-10 text-white mt-2 mb-4 p-1 text-xl rounded-lg hover:bg-green-900 transition"
            type="submit"
          ></button>
        </form>
        {skls.map((k) => (
          <div
            key={k}
            className="mb-5 rounded-lg p-3 h-20 bg-gray-200 border border-gray-300"
          >
            <div className="flex items-center justify-between mb-2">
              <strong className="text-gray-800 uppercase"></strong>
              <span className="bg-yellow-700 px-1 rounded-xl text-white"></span>
            </div>
            <p className="text-gray-800 mb-2"></p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default singleArticleLoading;
