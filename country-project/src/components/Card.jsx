import React, { useContext } from "react";
import {Data} from "../context/WorldDataApi";

const Card = () => {

  const {countries} = useContext(Data)
  return (
   <>
   {countries.map((elem, idx)=> {
    return <div key={idx} className=" w-[30%] bg-white rounded hover:bg-gray-200 transition-all duration-300 cursor-all ">
      <div className="w-full overflow-hidden h-[200]">
        <img
          className="object-cover w-full h-full hover:scale-110 transition-all duration-300"
          src={`${elem.image}`}
          alt={`${elem.country}`}
        />
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold">{elem.countryCode}</span>
          <h2 className="text-2xl font-bold">{elem.country}</h2>
        </div>
        <p className="text-gray-600 mb-2 text-sm" >{elem.continent}</p>
        <p className="text-gray-800 text-md">
          {elem.description}
        </p>
      </div>
    </div>
   })}
   </>
  );
};

export default Card;
