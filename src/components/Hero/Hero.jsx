import React from "react";
import herob from "../../assets/Intersect.png";
import { FaPlay } from "react-icons/fa";
import Spicynoodles from "../../assets/Spicynoodles.png";
import Vegetariansalad from "../../assets/Vegetariansalad.png";
import { FaRegStar } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";

const Hero = () => {

  return (
    <div className="max-w-[1240px] mx-auto mt-20 px-6 md:px-10">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap md:gap-30">
        {/* Left Content */}
        <div className="space-y-6  text-left">
          <h1 className="text-[40px] md:text-6xl font-bold leading-tight animate-shake ">
            Dive into Delights Of Delectable{" "}
            <span className="text-[#39DB4A]">Food</span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-800 animate-fade-right">
            Where Each Plate Weaves a Story of Culinary Mastery and <br />{" "}
            Passionate Craftsmanship
          </p>

          {/* Buttons */}
          <div className="flex  justify-center md:justify-start items-center gap-6 pt-2">
            {/* Order Now */}
            <button className="bg-[#39DB4A]  text-white md:text-xl text-[18px] md:px-6 px-3 md:py-3 py-2 rounded-full">
              Order Now
            </button>

            {/* Watch Video */}
            <div className="flex items-center gap-3">
              <p className="text-lg sm:text-xl animate-fade">Watch Video</p>
              <div className="shadow-2xl bg-white px-6 py-4 rounded-br-full animate-fade">
                <FaPlay />
              </div>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div>
          <div  className="flex justify-center  md:justify-end w-[320px] h-[320px] md:w-[450px] md:h-[450px] bg-[#39DB4A] rounded-full -z-10 m-">
            <img
              src={herob}
              alt="hero"
              className="w-full max-w-[450px] object-cover animate-fade "
            />
          </div>
          <div className="flex lg:flex-row flex-col md:gap-26 gap-4">
            <div  className="bg-[#ffffff] animate-flip-up shadow-[#000000bf] shadow-2xl max-w-[240px] flex justify-right items-center p-2 ml-10 md:ml-0 rounded-2xl">
              <img
                src={Spicynoodles}
                className="w-full max-w-[65px] object-cover "
              />
              <div className="flex flex-col ml-3">
                <p className="font-bold">Spicy noodles</p>
                <div className="flex">
                  <FaStar className="text-yellow-400 animate-pulse" />
                  <FaStar className="text-yellow-400 animate-pulse" />
                  <FaStar className="text-yellow-400 animate-pulse" />
                  <FaRegStar />
                  <FaRegStar />
                </div>
                <p>
                  <span className="text-red-500">$</span>18.00
                </p>
              </div>
            </div>
            <div className="bg-[#ffffff] animate-flip-down shadow-[#000000bf] shadow-2xl max-w-[240px] flex justify-right items-center p-2 ml-10 md:ml-0  rounded-2xl">
              <img
                src={Vegetariansalad}
                className="w-full max-w-[60px] object-cover "
              />
              <div className="flex-1 flex-col ml-3">
                <p className="font-bold">Spicy noodles</p>
                <div className="flex">
                  <FaStar className="text-yellow-400 animate-pulse" />
                  <FaStar className="text-yellow-400 animate-pulse" />
                  <FaStar className="text-yellow-400 animate-pulse" />
                  <FaStar className="text-yellow-400 animate-pulse" />
                  <FaRegStar />
                </div>
                <p>
                  <span className="text-red-500">$</span>23.00
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
