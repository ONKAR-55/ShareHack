import Hero from "./home/Hero";
import HeroStatistics from "./home/HeroStatistics";
import PopularPlaybooks from "./home/PopularPlaybooks";
import PopularTools from "./home/PopularTools";
import WhyShareHack from "./home/WhyShareHack";

const Home = () => {
  return (
    <div className="flex flex-col gap-16 pb-16">
      <Hero />
      <HeroStatistics />
      <PopularPlaybooks />
      <PopularTools />
      <WhyShareHack />
    </div>
  );
};

export default Home;
