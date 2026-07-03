import React, { useContext } from "react";
import Card from "./Card";

const Features = () => {
  return (
    <div className=" bg-gray-100 py-10">
      <div className="text-center flex flex-col gap-2">
        <h1 className=" text-3xl font-bold">Featured Countries</h1>
        <p className="text-gray-600 text-lg" >Here are some of the countries you might like!</p>
      </div>
      <div className=" flex gap-6 cointainer py-10">
        <Card/>
      </div>
    </div>
  );
};

export default Features;
