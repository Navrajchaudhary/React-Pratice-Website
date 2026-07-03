import React from "react";
import { BiWorld } from "react-icons/bi";
import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";


const Footer2 = () => {
  return (
    <div className="bg-gray-800 text-2xl py-6 px-15 text-white flex justify-between  gap-5 ">
      <div className="flex flex-col gap-2 items-start w-[25%]">
        <h3 className="text-sm font-bold flex items-center gap-2 ">
          <span className="text-xl text-blue-800">
            <BiWorld />
          </span>
          WorldAtlas
        </h3>
        <p className="text-gray-400 text-sm mt-3">
          Explore the world's countries, cultures, and geography all in one
          place. your ultimate destination for global knowledge.
        </p>
      </div>
      <div className="flex flex-col gap-2 items-start w-[25%] ">
        <h3 className="text-sm font-bold mb-3">Pages</h3>
        <ul className="flex flex-col gap-3 items-start text-sm text-gray-400">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/country">Country Explore</Link>
          <Link to="/contact">Contact</Link>
        </ul>
      </div>
      <div className="flex flex-col gap-2 items-start w-[25%]">
        <h3 className="text-sm font-bold ">
          Follow us on Social Media
        </h3>
        <div className="flex text-sm text-gray-400 gap-4 mt-3">
            <Link><FaFacebook/></Link>
            <Link><FaTwitter/></Link>
            <Link><FaInstagram/></Link>
            <Link><FaYoutube/></Link>
        </div>
        <p className="text-gray-400 text-sm mt-3">
          Stay Connected for the latest updates and news on countries and travel insights.
        </p>
      </div>
      <div className="flex flex-col gap-2 items-start w-[25%]">
        <h3 className="text-sm font-bold">
         Legal
        </h3>
        <ul className="flex flex-col gap-3 items-start text-sm text-gray-400 mt-3">
          <Link>Privacy Policy</Link>
          <Link>Terms of Service</Link>
          <Link>Cookie Policy</Link>
        </ul>
      </div>
    </div>
  );
};

export default Footer2;
