import React from "react";
import { BsForkKnife } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Navbar = ({search, setSearch}) => {

  const navigate = useNavigate()
  return (
    <header className="bg-white py-6 ">
      <nav className="flex justify-between items-center cointainer">
        <div className="flex gap-2 items-center">
          <span className="text-red-600 text-2xl font-bold">
            <BsForkKnife />
          </span>
          <h2 onClick={()=> navigate(`/`)} className="text-3xl font-bold cursor-pointer">TastyBites</h2>
        </div>

        <ul className="flex gap-8 font-medium">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/category">Categories</Link>
        </ul>

        <form className="flex gap-3 items-center">
          <input 
          onChange={(e)=> setSearch(e.target.value)}
          value={search}
          
          type="text" placeholder="Search Recipes..." className="outline-none bg-gray-200 w-70 py-2 px-4 rounded-full " />
          <button className="bg-red-600 py-2 px-4 font-bold text-white rounded-full">Submit Recipe</button>
        </form>
      </nav>
    </header>
  );
};

export default Navbar;
