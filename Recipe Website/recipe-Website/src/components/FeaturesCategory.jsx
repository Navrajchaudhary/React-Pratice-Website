import React, { useContext } from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import FeatureCard from "./FeatureCard";
import { CategoryData } from "../context/DataContext";

const FeaturesCategory = () => {

  const {limit , setLimit} = useContext(CategoryData)

  const handelNextBtn = () => {
     setLimit((prev)=> prev + 8 )
  }
  return (
    <>
      <div className="flex justify-between">
        <h2 className="text-3xl font-bold">Featured Recipes</h2>
        <div className="flex gap-2 items-center cursor-pointer">
          <h2 className="flex gap-2 text-red-600 items-center text-md font-bold">
            View All
          </h2>
          <span className="text-red-600 text-sm">
            <FaArrowRightLong />
          </span>
        </div>
      </div>

      <div className="flex justify-between gap-3 flex-wrap">
        <FeatureCard/>
      </div>

      {limit >= 50 ? '' : <div className="flex items-center justify-center pb-6 gap-7">
        <button onClick={handelNextBtn} className="bg-red-600 px-4 py-2 rounded-full text-white font-bold cursor-pointer">More Recipes</button>
      </div>}
    </>
  );
};

export default FeaturesCategory;
