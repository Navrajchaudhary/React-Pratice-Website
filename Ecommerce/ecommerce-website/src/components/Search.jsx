import React from "react";
import { IoSearch } from "react-icons/io5";

const Search = ({className}) => {
  return (
    <form className= {`${className} flex px-4 py-1 rounded md:flex items-center md:rounded-full md:w-140 gap-2`}>
      <IoSearch className="text-gray-500" />
      <input
        type="text"
        placeholder="Search Product..."
        className="w-full py-2 outline-none"
      />
    </form>
  );
};

export default Search;
