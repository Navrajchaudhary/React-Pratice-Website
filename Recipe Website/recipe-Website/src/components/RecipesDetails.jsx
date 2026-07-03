import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa6";
import { useParams } from "react-router-dom";

const RecipesDetails = () => {
  const { id } = useParams();

  const [recipe, setRecipes] = useState(null);

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/recipes/${id}`)
      .then((res) => setRecipes(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!recipe) {
    return <h1>Loading...</h1>;
  }
  return (
    <>
      <div className="max-w-5xl mx-auto p-10">
        <img
          src={recipe.image}
          alt=""
          className="w-full h-96 object-cover rounded-xl"
        />

        <h1 className="text-4xl font-bold mt-5">{recipe.name}</h1>

        <p className="mt-4 flex gap-2 items-center font-bold">
          Rating:{" "}
          <span className="text-yellow-400 text-xl">
            <FaStar></FaStar>
          </span>{" "}
          {recipe.rating}
        </p>

        <p className="font-bold">Cook Time: {recipe.cookTimeMinutes} mins</p>

        <h2 className="text-2xl font-bold mt-6">Ingredients</h2>

        <ul className="list-disc ml-6">
          {recipe.ingredients.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <h2 className="text-2xl font-bold mt-6">Instructions</h2>

        <ol className="list-decimal ml-6">
          {recipe.instructions.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </div>

    </>
  );
};

export default RecipesDetails;
