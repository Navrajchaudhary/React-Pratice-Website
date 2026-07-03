import React from "react";
import Category from "./Category";

import FeaturesCategory from "./FeaturesCategory";
import Hero from "./Hero";
import { Route, Routes } from "react-router-dom";


const Home = () => {



  return (
    <div className="cointainer">
      
      <Hero/>
      <Category />
      <FeaturesCategory/>

    </div>
  );
};

export default Home;
