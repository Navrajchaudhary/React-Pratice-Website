import React, { useContext, useState } from "react";
import { CategoryData } from "../context/DataContext";
import { FaArrowRightLong } from "react-icons/fa6";

const Category = () => {
  const { Categories } = useContext(CategoryData);
  const [categories, setCategories] = useState(Categories);
  return (
    <div className="my-10">
      <div className="flex justify-between">
        <h2 className="text-3xl font-bold">Popular Categories</h2>
        <div className="flex gap-2 items-center cursor-pointer">
          <h2 className="flex gap-2 text-red-600 items-center text-md font-bold">
            View All
          </h2>
          <span className="text-red-600 text-sm">
            <FaArrowRightLong />
          </span>
        </div>
      </div>

      <div className="flex justify-between gap-5">
        {categories.map((elem, idx) => {
          return (
            <div
              key={idx}
              className="w-[20%] bg-white p-5 flex items-center justify-center flex-col rounded-2xl my-10"
            >
              <div
                className={`p-4 rounded-full ${elem.background} text-2xl ${elem.iconColor}`}
              >
                {elem.icon}
              </div>
              <h3 className="text-lg font-bold mt-5">{elem.title}</h3>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Category;
