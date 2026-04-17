import { useState } from "react";
import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import About from "../components/About";
import ShashanRobotics from "../components/ShashanRobotics";
import Services from "../components/Services";
import Skills from "../components/Skills";
import Portfolio from "../components/Portfolio";
import Loader from "../components/Loader";

const Home = () => {
  const [loading, setLoading] = useState(!sessionStorage.getItem("hasLoaded"));

  if (loading) {
    return <Loader setLoading={(val) => {
      if(!val) sessionStorage.setItem("hasLoaded", "true");
      setLoading(val);
    }} />;
  }

  return (
    <>
      <Navigation />
      <Hero />
      <About />
      <ShashanRobotics />
      <Services />
      <Skills />
      <Portfolio />
    </>
  );
};

export default Home;
