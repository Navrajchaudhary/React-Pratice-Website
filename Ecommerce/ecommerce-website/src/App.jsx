import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Categories from "./components/Categories";
import Home from "./components/Home";

const App = () => {
  const [cart, setCart] = useState([]);

  const handelAddToCart = (product) => {
    setCart((prevCart) => {
      const existProduct = prevCart.find((item) => item.id === product.id);

      if (existProduct) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prevCart, {...product, quantity : 1} ]
    });
  };

  return (
    <div className="bg-gray-100 min-h-screen w-full">
      <Navbar cart={cart} setCart={setCart} />
      <Categories />
      <Home handelAddToCart={handelAddToCart} />
    </div>
  );
};

export default App;
