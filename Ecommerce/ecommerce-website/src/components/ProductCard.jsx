import React from "react";

const ProductCard = ({product, handelAddToCart}) => {

  return (
    <div className="bg-white w-45 md:w-64 shrink-0 py-4 px-3 rounded relative">
      <div className="h-40 rounded overflow-hidden relative">
        <span className={`absolute  left-2 top-2 px-2 py-1 rounded text-sm tracking-tight ${product.brand? "bg-green-200": ''}`}>
          {product.brand}
        </span>
        <span className="absolute bottom-0 left-1/2 text-center -translate-x-1/2 bg-black/50 w-full text-white py-1 ">
          Only <span>{product.stock}</span> left
        </span>
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="mt-2 ">
        <span className="bg-gray-100 py-1 px-3 text-sm rounded tracking-tight">{product.category}</span>
        <h2 className="mt-2 text-md font-bold tracking-tight">{product.title}</h2>
        <h3 className="text-md font-semibold my-2">${product.price}</h3>
        <button
        onClick={()=> handelAddToCart(product)}
        className="bg-amber-500 px-3 py-2 rounded text-white w-full">Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductCard;
