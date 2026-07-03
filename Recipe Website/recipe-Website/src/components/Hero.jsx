import React from 'react'

const Hero = () => {
  return (
    <div className="mt-10 h-90 ">
        <div className="h-full w-full bg-[url('https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center bg-no-repeat  rounded-3xl h-full relative overflow-hidden z-999">
          <div className="relative z-10 flex justify-center items-start flex-col gap-4 h-full px-10">
            <h1 className="text-white text-6xl font-bold">
              Discover Delicious Recipes
            </h1>
            <p className="text-white text-xl">
              Explore Hundreds of easy-to-follow recipes for every occasion
            </p>
            <button className="bg-red-600 py-3 px-6 font-bold text-white rounded-full">
              Browse All Recipes
            </button>
          </div>

          <div className="absolute inset-0 bg-black/40"></div>
        </div>
      </div>
  )
}

export default Hero
