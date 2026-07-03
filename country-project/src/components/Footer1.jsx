import React from "react";
import Footer2 from "./Footer2";

const Footer = () => {
  return (
    <>
      <div className="bg-gray-700 text-center py-4 px-15 flex justify-between">
        <div className="text-white flex flex-col items-start gap-1">
          <h3 className="text-xl font-bold">Have Question or Suggestion?</h3>
          <p className="text-gray-400">Feel free to reach out to us!</p>
        </div>
        <button className="bg-orange-400 cursor-pointer text-gray-800 font-bold py-2 px-4 rounded hover:bg-orange-500 transition-all duration-300">
          Get In Touch
        </button>
      </div>
      <Footer2 />
    </>
  );
};

export default Footer;
