import React from "react";
import ExploreCard from "./ExploreCard";

const Explore = () => {
  return (
    <div className="mt-10 py-10">
      <div className="text-center flex flex-col gap-2">
        <h1 className=" text-3xl font-bold">What You Can Explore</h1>
        <p className="text-gray-600 text-lg">
          Dive deep into the details that makes each country unique.
        </p>
      </div>
      <div className=" flex gap-6 cointainer py-10">
        <ExploreCard/>
      </div>
    </div>
  );
};

export default Explore;
