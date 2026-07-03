import React from "react";
import { Link } from "react-router-dom";
import ExploreBtn from "../Buttons/ExploreBtn";
import { BiWorld } from "react-icons/bi";

const Header = () => {
  return (
    <>
      <header className=" bg-gray-800 text-white p-4 fixed top-0 w-full z-10">
        <nav className="flex justify-between container items-center px-10">
          <h3 className="text-2xl font-bold flex items-center gap-2 ">
            <span>
              <BiWorld />
            </span>
            WorldAtlas
          </h3>
          <div className="flex gap-6 font-medium">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/country">Country</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <ExploreBtn />
        </nav>
      </header>
    </>
  );
};

export default Header;
