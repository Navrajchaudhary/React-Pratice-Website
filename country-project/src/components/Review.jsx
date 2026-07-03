import React from "react";
import { MdOutlineCastForEducation } from "react-icons/md";
import { IoAirplane } from "react-icons/io5";
import { VscLightbulb } from "react-icons/vsc";

const Review = () => {
  return (
    <div className="bg-gray-100 flex justify-between items-start container p-15 ">
      <div className="w-1/2 h-full  flex justify-center items-center">
        <img
          className="w-[80%] h-80 object-cover "
          src="https://plus.unsplash.com/premium_vector-1764873596149-cbcbf89fa10b?q=80&w=1207&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt=""
        />
      </div>
      <div className="w-1/2">
        <h2 className="text-2xl font-bold mb-4 text-gray-700">
          Why WorldAtlas?
        </h2>
        <p className="text-gray-700 mb-6">
          WorldAtlas is the ultimate destination for all your geographical
          needs. With comprehensive information about every country, our
          platform offers an immersive experience that connects you with the
          world like never before.
        </p>
        <div className="flex flex-col gap-4 items-start">
          <div className="flex gap-3 items-center">
            <span className="text-yellow-400 text-2xl ">
              <MdOutlineCastForEducation />
            </span>
            <p className="text-gray-700">
              Students - Research tools and country profile for academic
              projects
            </p>
          </div>
          <div className="flex gap-3 items-center">
            <span className="text-yellow-400 text-2xl ">
              <IoAirplane />
            </span>
            <p className="text-gray-700">
              Travelers - Detailed country information for planning trips and
              exploring new destinations
            </p>
          </div>
          <div className="flex gap-3 items-center">
            <span className="text-yellow-400 text-2xl ">
              <VscLightbulb />
            </span>
            <p className="text-gray-700">
              Curious Learners - Engaging content and interactive maps to
              satisfy your curiosity about the world
            </p>
          </div>

          <button className="bg-gray-800 text-white font-bold py-2 px-4 cursor-pointer rounded hover:bg-blue-900 transition-all duration-300">
            Learn More About us
          </button>
        </div>
      </div>
    </div>
  );
};

export default Review;
