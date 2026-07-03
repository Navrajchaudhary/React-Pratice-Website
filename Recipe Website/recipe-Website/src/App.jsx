import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import { Route, Routes } from "react-router-dom";
import RecipesDetails from "./components/RecipesDetails";

const App = () => {

  const [search, setSearch] = useState('')
  return (
    <>
      <div className="bg-gray-100 text-gray-900 min-h-screen w-full">
        <Navbar search={search} setSearch={setSearch}  />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipe/:id" element={<RecipesDetails />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
