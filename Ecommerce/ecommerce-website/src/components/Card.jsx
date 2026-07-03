import React from "react";
import { FaStar } from "react-icons/fa";

const Card = ({elem}) => {
  return (
    <div className="bg-white py-4 px-3 w-62 shrink-0 rounded">
      <div className="h-50 rounded overflow-hidden">
        <img src={elem.image} alt="" className="h-full w-full object-cover" />
      </div>
      <div className="mt-2">
        <span className="bg-purple-200 py-1 px-2 text-sm rounded text-purple-500 font-semibold">
          {elem.category}
        </span>
        <h2 className="text-xl font-bold my-1">{elem.title}</h2>
        <div className="flex justify-between items-center mb-2">
          <div className="flex gap-1 items-center justify-center">
            {" "}
            <span className="text-xl text-yellow-500">
              <FaStar />
            </span>{" "}
            <span className="text-lg">{elem.rating}</span>
          </div>
          <span className="text-lg">{elem.reviews}</span>
        </div>
        <div className=" relative gap-10 flex ">
          <div className="flex items-center gap-1 mt-3">
            <h4 className="text-lg font-bold">{elem.price}</h4>
            <h4 className=" text-md font-semibold line-through">
              {elem.oldPrice}
            </h4>
            <p className="bg-red-200 text-sm py-1 px-2 absolute left-18 -top-3 rounded font-semibold text-red-500">
              {elem.discount}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
