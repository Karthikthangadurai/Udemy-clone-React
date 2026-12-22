import Hero from "../sections/Hero";
import Slidebar from "../sections/Slidebar";
import Courses from "../sections/Courses";
import Career from "../sections/Career";
import Skills from "../sections/Skills";
import SubscriptionCard from "../sections/SubscriptionCard";
import Card from "../sections/Card";
import PopularSkills from "../sections/PopularSkills";

const Home = () => {
  return (
    <>
      <Hero/>
      <Slidebar/>
      <Courses/>
      <SubscriptionCard/>
      <Skills/>
      <Card/>
      <Career/>
      <PopularSkills/>
    </>
  );
};

export default Home;
