import React from "react";
import HeroSection from "./Component/HeroSection";
import Nav from "./Component/Nav";
import OurServices from "./Component/OurServices";
import MoreServices from "./Component/MoreServices";
import Customer from "./Component/Customer";
import Article from "./Component/Article";

const App = () => {
  return (
    <div>
      <Nav />
      <HeroSection />
      <OurServices />
      <MoreServices />
      <Customer />
      <Article/>
    </div>
  );
};

export default App;
