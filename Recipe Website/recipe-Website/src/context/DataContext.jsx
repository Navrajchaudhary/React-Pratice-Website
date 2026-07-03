import React, { createContext, useEffect, useState } from "react";
import {
  MdBreakfastDining,
  MdLunchDining,
  MdDinnerDining,
} from "react-icons/md";
import { IoIosColorPalette } from "react-icons/io";
import { FaLeaf } from "react-icons/fa";
import { FaFish } from "react-icons/fa";
import axios from "axios";

const Categories = [
  {
    id: 1,
    icon: <MdBreakfastDining />,
    title: "Brakfast",
    background: "bg-yellow-300",
    iconColor: "text-yellow-500",
  },
  {
    id: 2,
    icon: <MdLunchDining />,
    title: "Lunch",
    background: "bg-gray-300",
    iconColor: "text-gray-500",
  },
  {
    id: 3,
    icon: <MdDinnerDining />,
    title: "Dinner",
    background: "bg-red-300",
    iconColor: "text-red-500",
  },
  {
    id: 4,
    icon: <IoIosColorPalette />,
    title: "Desserts",
    background: "bg-purple-300",
    iconColor: "text-purple-500",
  },
  {
    id: 5,
    icon: <FaLeaf />,
    title: "Vegetarians",
    background: "bg-green-300",
    iconColor: "text-green-500",
  },
  {
    id: 6,
    icon: <FaFish />,
    title: "Seafood",
    background: "bg-blue-300",
    iconColor: "text-blue-500",
  },
];

export const CategoryData = createContext();

const DataContext = ({ children }) => {
  const [recipes, setRecipes] = useState([]);
  const [limit, setLimit] = useState(8)

  const recipesApi = async () => {

    const url = `https://dummyjson.com/recipes?limit=${limit}`

    try {
      const response = await axios.get(url);
      setRecipes(response.data.recipes);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    recipesApi();
  }, [limit]);

  return (
    <div>
      <CategoryData.Provider value={{ Categories, recipes, limit, setLimit}}>
        {children}
      </CategoryData.Provider>
    </div>
  );
};

export default DataContext;
