import React from "react";
import { useContext } from "react";
import { Data } from "../context/WorldDataApi";
import {
  FaFlag,
  FaCity,
  FaUsers,
  FaLanguage,
  FaMapMarkedAlt,
  FaLightbulb,
} from "react-icons/fa";

const About = () => {
  const { countryPagesData } = useContext(Data);
  return (
    <>
      <div className="bg-gray-800 h-[70%]">
        <div className="w-[60%] cointainer flex flex-col items-center justify-center h-full gap-6">
          <h1 className="text-4xl font-bold text-white ">
            Discover the world with world, One Country at a Time
          </h1>
          <p className="text-gray-300 mt-4 text-lg">
            WorldAtlas is a comprehensive platform that provides detailed
            information about every country in the world. Our mission is to
            connect people with the world and help them explore new cultures,
            traditions, and lifestyles. Whether you're a student, traveler, or
            curious learner, WorldAtlas has something for everyone.
          </p>

          <button className="py-3 px-6 bg-orange-400 rounded font-bold cursor-pointer text-gray-800 mt-6 hover:bg-orange-500 transition-all duration-300 hover:text-white  ">
            Start Exploring Countries
          </button>
        </div>
      </div>

      <div className="bg-gray-100 flex justify-between items-start container p-15 ">
        <div className="w-1/2">
          <h2 className="text-2xl font-bold mb-4 text-gray-700">Our Mission</h2>
          <div className="text-gray-700 mb-6 flex flex-col gap-3">
            <p>
              {" "}
              Our mission is to provide a comprehensive platform that connects
              people with the world and helps them explore new cultures,
              traditions, and lifestyles. We believe that by providing detailed
              information about every country, we can help people broaden their
              horizons and gain a deeper understanding of the world around them.
            </p>

            <p>
              Whether you're a student, traveler, or curious learner, WorldAtlas
              has something for everyone. Our platform is designed to be
              user-friendly and accessible, making it easy for anyone to explore
              the world from the comfort of their own home.
            </p>

            <p>
              we are committed to providing accurate and up-to-date information
              about every country, including its history, culture, geography,
              and more. Our team of experts works tirelessly to ensure that our
              platform is a reliable source of information for anyone looking to
              learn more about the world.
            </p>
          </div>
        </div>
        <div className="w-1/2 h-full  flex justify-center items-center">
          <img
            className="w-[80%] h-90 object-cover "
            src="https://plus.unsplash.com/premium_vector-1760395864239-fc5f34fe3619?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D"
            alt=""
          />
        </div>
      </div>

      <div className="py-10">
        <div className="text-center flex flex-col gap-2">
          <h1 className=" text-3xl font-bold text-gray-700">
            What You'll Find on Country Pages
          </h1>
          <p className="text-gray-600 text-lg">
            Each country page on WorldAtlas is packed with information about the
            country's history, culture, geography, and more.
          </p>
        </div>

        <div className="flex flex-wrap justify-center cointainer h-full rounded-2xl gap-6 ">
          {countryPagesData.map((elem, idx) => {
            return (
              <div key={idx} className="w-[30%] flex items-center flex-col p-8 gap-2 bg-gray-100 rounded-2xl hover:bg-gray-200 hover:shadow-md hover:scale-105 transition-all duration-300 mt-10">
                <div className="text-2xl bg-gray-700 text-white p-4 rounded-full">
                  {elem.icon === "FaFlag" && <FaFlag />}
                  {elem.icon === "FaCity" && <FaCity />}
                  {elem.icon === "FaUsers" && <FaUsers />}
                  {elem.icon === "FaLanguage" && <FaLanguage />}
                  {elem.icon === "FaMapMarkedAlt" && <FaMapMarkedAlt />}
                  {elem.icon === "FaLightbulb" && <FaLightbulb />}
                </div>
                <h3 className="text-lg font-bold text-gray-700">{elem.title}</h3>
                <p className="text-gray-600 text-sm text-center mb-4 tracking-tight ">
                  {elem.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default About;
