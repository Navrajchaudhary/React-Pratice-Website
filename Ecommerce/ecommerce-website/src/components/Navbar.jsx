import React, { useState, useEffect } from "react";

import { FaShoppingBag } from "react-icons/fa";
import Search from "./Search";
import { RxHamburgerMenu } from "react-icons/rx";
import Logo from "./Logo";
import { RxCross2 } from "react-icons/rx";
import { MdOutlineRemoveShoppingCart } from "react-icons/md";

const Navbar = ({ cart, setCart }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCartOpen, setisCartOpen] = useState(false);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const increaseQnty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id == id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const decreaceQnty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id == id ? { ...item, quantity: item.quantity - 1 } : item,
      ),
    );
  };

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    // Cleanup
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isCartOpen]);

  return (
    <div>
      <header className="bg-white p-4 border-b border-gray-300">
        <nav className=" flex justify-between items-center md:cointainer gap-2">
          <Logo />

          <Search className="hidden md:flex md:bg-gray-200" />

          <div className="md:flex items-center gap-6 flex">
            <div className="hidden  gap-5 items-center md:flex ">
              <a href="#">My Account</a>
              <a href="#">Products</a>
            </div>
            <div
              onClick={() => setisCartOpen(true)}
              className="flex items-center relative cursor-pointer"
            >
              <FaShoppingBag className="text-xl" />
              <span className="absolute bg-purple-700 top-2 left-3 w-5 h-5 rounded-full flex items-center justify-center text-white text-sm">
                {cart.length}
              </span>
            </div>
            <div className="md:hidden" onClick={() => setIsOpen(true)}>
              <RxHamburgerMenu className="text-2xl font-bold" />
            </div>
          </div>
        </nav>

        {/* overflow */}
        {isOpen && (
          <div
            className="bg-black/50 fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          ></div>
        )}

        {/* {sidebar} */}

        {isOpen && (
          <div
            className={`fixed top-0 left-0 bg-white h-full w-64 z-60 transform transition-transform duration-300 shadow-lg ${isOpen}? translate-x-0 : "-translate-x-full" `}
          >
            <div className="flex justify-between p-4 items-center border-b border-gray-200 shadow-sm">
              <Logo />
              <button onClick={() => setIsOpen(false)}>
                <RxCross2 className="text-2xl font-bold" />
              </button>
            </div>

            <div className="flex flex-col gap-5 p-4">
              <a href="#">My Account</a>
              <a href="#">Products</a>
            </div>
          </div>
        )}

        {isCartOpen && (
          <div
            className="bg-black/50 fixed inset-0 z-40"
            onClick={() => setisCartOpen(false)}
          ></div>
        )}

        {isCartOpen && (
          <div className="fixed h-full top-0 right-0 bg-white w-full md:w-150 z-50 ">
            <div className="flex justify-between items-center border-b-2 border-gray-200 p-4 fixed w-full">
              <h2 className="text-xl font-semibold">My Cart</h2>
              <button onClick={() => setisCartOpen(false)}>
                <RxCross2 className="text-2xl font-bold" />
              </button>
            </div>

            <div className=" my-15 h-full pb-30 overflow-y-auto">
              {cart.length === 0 ? (
                <div className="flex flex-col gap-2 items-center justify-center mt-20">
                  <MdOutlineRemoveShoppingCart className="text-6xl text-gray-600" />
                  <h1 className="text-2xl text-gray-600">Empty Cart.</h1>
                </div>
              ) : (
                cart.map((product, idx) => {
                  return (
                    <div
                      key={idx}
                      className="flex p-4 justify-between gap-4 border-b-2 border-gray-300 relative"
                    >
                      <button className="absolute right-1 bg-red-200 text-xl py-1 px-3 rounded text-red-500">
                        X
                      </button>
                      <div className="w-40 h-25 rounded overflow-hidden border border-gray-200">
                        <img
                          src={product.thumbnail}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="w-full">
                        <h2 className="text-xl font-semibold tracking-tight mr-8">
                          {product.title}
                        </h2>
                        <div className="flex justify-between mt-9">
                          <h3 className="font-semibold text-xl">
                            ${product.price}
                          </h3>
                          <div className="flex gap-3  items-center">
                            <button onClick={()=> decreaceQnty(product.id)} className="bg-gray-200 py-1 px-2 text-xl">
                              -
                            </button>
                            <span className="text-xl font-semibold">
                              {product.quantity}
                            </span>
                            <button
                              onClick={() => increaseQnty(product.id)}
                              className="bg-gray-200 py-1 px-2 text-xl"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gray-200 w-full fixed left-0 bottom-0 px-4 py-2 flex items-center justify-between">
                        <div>
                          <h3 className="text-md font-medium">
                            Subtotal: ${totalPrice}
                          </h3>
                          <h4 className="text-sm text-gray-600 ml-2">
                            Shipping Fee: $100
                          </h4>
                        </div>
                        <div>
                          <button className="px-4 py-2 bg-orange-400 text-white">
                            Checkout({cart.length})
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </header>

      <nav className="shadow-sm">
        <Search className="md:hidden bg-gray-100" />
      </nav>
    </div>
  );
};

export default Navbar;
