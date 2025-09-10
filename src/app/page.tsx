import Hero from "@/components/home/Hero";
import WebHosting from "@/components/home/WebHosting";

const HomePage = () => {
  console.log("from home");
  return (
    <section>
      <Hero />
      <h2 className="text-center mt-10 text-3xl font-bold">
        choose web hosting plane
      </h2>
      <div className="container m-auto flex justify-center items-center my-7 flex-wrap md:gap-7">
        <WebHosting />
        <WebHosting />
        <WebHosting />
      </div>
    </section>
  );
};

export default HomePage;
