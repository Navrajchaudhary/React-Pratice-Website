import React from "react";
import Features from "../components/Features";
import Explore from "../components/Explore";
import Review from "../components/Review";
import Footer from "../components/Footer1";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
    <div className="bg-gray-800 h-[80%] py-30">
      <div className="flex cointainer justify-between items-center h-full">
        <div className="w-[70%] ">
          <h1 className="text-5xl font-bold text-white">
            Discover Every Countryon Our Platform
          </h1>
          <p className="text-gray-300 mt-4 text-lg">
            Explore the world with us and discover every country on our
            platform. From the bustling cities to the serene countryside, we
            have it all. Start your journey today and experience the beauty of
            the world like never before.
          </p>

          <button  className="py-3 px-6 bg-orange-400 rounded font-bold cursor-pointer text-gray-800 mt-6 hover:bg-orange-500 transition-all duration-300 hover:text-white  ">
            Start Exploring Countries
          </button>
        </div>
        <div className="w-[40%] h-full">
          <img
            className="object-fill "
            src="https://pngtree.com/freepng/vector-world-map-with-country-and-capital-successful-silhouette-worldwide-vector_10043867.html"
            alt=""
          />
        </div>
      </div>
    </div>
    <Features/>
    <Explore/>
    <Review/>
    <Footer/>
    </>
  );
};

export default Home;
