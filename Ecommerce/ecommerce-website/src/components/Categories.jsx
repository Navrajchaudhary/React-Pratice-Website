import React, { useState } from "react";

const Categories = () => {

  const [activeCategory, setActiveCategory] = useState('All')

  let categoriesItem = [
    "All",
    "Beauti",
    "Fragrances",
    "Furniture",
    "Groceries",
    "Home-decoration",
    "Kitchen-accessories",
    "laptops",
    "mens-shirts",
    "mens-shoes",
    "mens-watches",
    "mobile-accessories",
    "motorcycle",
    "skin-care",
    "smartphones",
    "sports-accessories",
    "sunglasses",
    "tablets",
    "tops",
    "vehicle",
    "womens-bags",
    "womens-dresses",
    "womens-jewellery",
    "womens-shoes",
    "womens-watches",
  ];
  return (
    <div
      className="flex gap-4 overflow-x-scroll items-center px-4 py-2 border-b border-gray-300 shadow-sm"
      id="scroll"
    >
      {categoriesItem.map((item, idx) => {
        return (
          <div 
          onClick={()=> setActiveCategory(item)}
          key={idx}
           className={`py-1 px-3 rounded text-nowrap transition ${activeCategory=== item ? "bg-purple-600 text-white": "bg-gray-200"}`}>
            {item}
          </div>
        );
      })}
    </div>
  );
};

export default Categories;
