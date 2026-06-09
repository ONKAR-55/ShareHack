import Hero from "./Home/Hero";
import HeroStatistics from "./Home/HeroStatistics";
import PopularPlaybooks from "./Home/PopularPlaybooks";
import PopularTools from "./Home/PopularTools";
import WhyShareHack from "./Home/WhyShareHack";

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
