import React from "react";
import { useContext } from "react";
import { Data } from "../context/WorldDataApi";
import {
  FaGlobeAsia,
  FaLandmark,
  FaUtensils,
  FaMountain,
  FaBookOpen,
} from "react-icons/fa";

const ExploreCard = () => {
  const { exploreData } = useContext(Data);

  return (
    <>
      {exploreData.map((elem, idx) => {
        return (
          <div key={idx} className="w-[20%] h-full bg-gray-100 rounded-2xl hover:scale-105 transition-all duration-300 cursor-all hover:shadow-md">
            <div className="flex items-center flex-col p-4 gap-2 hover:bg-gray-200 rounded-2xl transition-all duration-300">
              <div className="text-2xl bg-gray-700 text-white p-4 rounded-full">
                {elem.icon === "FaMountain" && <FaMountain />}
                {elem.icon === "FaLandmark" && <FaLandmark />}
                {elem.icon === "FaUtensils" && <FaUtensils />}
                {elem.icon === "FaBookOpen" && <FaBookOpen />}
                {elem.icon === "FaGlobeAsia" && <FaGlobeAsia />}
              </div>
              <h2 className="text-lg font-bold text-gray-700">{elem.title}</h2>
              <p className="text-gray-600 text-sm text-center mb-4 tracking-tight ">
               {elem.description}
              </p>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default ExploreCard;
