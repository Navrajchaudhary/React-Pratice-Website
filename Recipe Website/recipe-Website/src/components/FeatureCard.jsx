import React, { useContext, useState } from "react";
import { CategoryData } from "../context/DataContext";
import { AiFillClockCircle } from "react-icons/ai";
import { FaStar } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const FeatureCard = () => {
  const { recipes } = useContext(CategoryData);
   const {page, setPage} = useContext(CategoryData)

  const navigate = useNavigate();

  return (
    <>
      {recipes.map((elem, idx) => {
        return (
          <div key={idx} className="bg-white w-[23%] rounded-2xl my-10">
            <div className="h-60 w-full rounded-t-2xl overflow-hidden ">
              <img
                src={`${elem.image}`}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <div className="pt-4 px-6 flex gap-4 items-center ">
              <span className="bg-red-200 rounded-full text-red-600 px-3 py-1 font-medium">
                {elem.mealType[0]}
              </span>
              <p className="text-green-600 flex items-center gap-2 bg-green-200 px-3 py-1 rounded-full">
                {" "}
                <span>
                  <AiFillClockCircle />
                </span>
                <span>{elem.cookTimeMinutes} mins</span>
              </p>
            </div>

            <div className="p-4">
              <h2 className="text-lg font-bold">{elem.name}</h2>
            </div>

            <div className="px-4 pb-4 flex justify-between items-center">
              <button 
              onClick={()=> navigate(`/recipe/${elem.id}`)}
              
              className="bg-red-600 py-2 px-4 font-bold text-white rounded-full cursor-pointer">
                See Recipes
              </button>
              <p className="flex items-center gap-2 ">
                <span className="text-yellow-500 text-lg">
                  <FaStar />
                </span>{" "}
                {elem.rating}
              </p>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default FeatureCard;
