import React, { useEffect, useState } from "react";
import TrandingData from "./TrandingData";
import axios from "axios"

import Card from "./Card";
import ProductCard from "./ProductCard";

const Home = ({handelAddToCart}) => {
  const [trandingData, setTrandingData] = useState(TrandingData);
  const [productData, setProductData] = useState([])
  const [limit, setLimit] = useState(10)

  const ProductData = async() => {
    const url = `https://dummyjson.com/products?limit=${limit}`
    const response = await axios.get(url)
    setProductData(response.data.products)
  }


  useEffect(()=> {
    ProductData()
  },[limit])

  return (
    <>
      <div className="bg-[url(https://media.istockphoto.com/id/2200816197/photo/female-professional-studying-product-label-wearing-eyeglasses-in-grocery-store-aisle.webp?a=1&b=1&s=612x612&w=0&k=20&c=So9k-JhqFkaXu1tzoxxuOBykoMvl3weiFjSsAC9_Z74=)] md:bg-[url(https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fHByb2R1Y3R8ZW58MHx8MHx8fDA%3D)] h-90 w-full bg-cover bg-center bg-no-repeat relative flex justify-start items-center">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="flex flex-col z-10 md:p-8 p-5 md:w-1/2">
          {/* <h4 className="text-purple-600 font-semibold ">Spring Collection 2026</h4> */}
          <h1 className="text-2xl font-bold text-white tracking-tight mb-2  md:text-5xl">
            Discover Your{" "}
            <span className="text-purple-500">Signature Style</span>
          </h1>
          <p className="text-gray-200 tracking-tight md:tracking-normal md:text-xl">
            Elevate your wardrobe with our latest arrivals. From timeless
            classics to contemporary trends, find the perfect pieces to express
            your unique style.
          </p>

          <div className="mt-3">
            <button className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-transparent transition duration-300 font-semibold border-2 border-purple-500">
              Shop Now
            </button>
            <button className="font-semibold border-2 border-purple-500 text-white px-4 py-2 rounded transition duration-300 ml-2 hover:bg-purple-500">
              View Collection
            </button>
          </div>
        </div>
      </div>

      <div className="bg-gray-200 ">
        <h3 className="text-2xl font-bold py-5 px-4">Tranding Now</h3>
        <div
          className=" flex flex-nowrap gap-5 overflow-x-scroll pb-4"
          id="scroll"
        >
          {trandingData.map((elem, idx) => {
            return <Card elem={elem} key={idx} />;
          })}
        </div>
      </div>

      {/* product section */}

      <div className="bg-gray-200 ">
        <h3 className="text-2xl font-bold py-5 px-4">All Products</h3>
        <div className=" grid grid-cols-2 gap-2 px-2 md:px-20 md:flex md:flex-wrap  md:cointainer md:gap-5 " >
          {productData.map((product, idx)=> {
            return <ProductCard key={idx} product={product} handelAddToCart={handelAddToCart}/>
          })}
        </div>
        <div className="py-5 text-center">
          <button
           onClick={()=> setLimit(prev => prev + 10)}
          className="bg-orange-500 px-3 py-2 rounded text-white" >Show More </button>
        </div>
      </div>
    </>
  );
};

export default Home;
