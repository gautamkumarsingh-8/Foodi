import React from "react";
import { PiBowlFoodFill } from "react-icons/pi";
import { FaShippingFast } from "react-icons/fa";
import { BsCartCheck } from "react-icons/bs";
import { BsFillGiftFill } from "react-icons/bs";
import Aos from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Services = () => {
      useEffect(() => {
      Aos.init();
    }, []);
  return (
    <section className="mt-10 pb-5 md:px-20 px-5">
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-2 justify-center items-center">
        <div className="grid col-span-1">
          <div className="">
            <p className="text-3xl text-red-500 font-bold pb-5">
              Our Story & Services
            </p>
            <h1 data-aos="fade-down" className="text-5xl/15 font-bold pb-6">
              Our Culinary Journey <br /> And Services
            </h1>
            <p data-aos="fade-right" className="max-w-[540px] text-zinc-800 pb-3 text-lg/8 ">
              Rooted in passion, we curate unforgettable dining experiences and
              offer exceptional services, blending culinary artistry with warm
              hospitality.
            </p>
            <button data-aos="zoom-in" className="bg-green-600 px-10 py-3 text-white rounded-full">
              Explore
            </button>
          </div>
        </div>
        <div className="grid col-span-1 py-10">
          <div
            className="grid grid-cols-2 gap-4"
          >
            <div data-aos="flip-left" className="bg-[#ffffff] md:w-[220px] w-[160px] rounded-xl  shadow-[#00000056] shadow-2xl md:h-[220px] h-[200px]">
              <div className="flex justify-center items-center pb-2">
                {" "}
                <PiBowlFoodFill className="md:text-[130px] text-[80px] text-green-600 " />
              </div>
              <div className="text-center">
                <h1 className="text-green-400 font-bold md:text-2xl text-xl">
                  Fast delivery
                </h1>
                <p className="max-w-[500px] py-1  text-[#90BD95] font-medium">
                  We deliver your order promptly to your door
                </p>
              </div>
            </div>
            <div data-aos="flip-right" className="bg-[#ffffff] md:w-[220px] w-[160px] rounded-xl  shadow-[#00000056] shadow-2xl md:h-[220px] h-[200px]">
              <div className="flex justify-center items-center pb-2">
                {" "}
                <FaShippingFast className="md:text-[130px] text-[80px] text-green-600 " />
              </div>
              <div className="text-center">
                <h1 className="text-green-400 font-bold md:text-2xl text-xl">
                  Catering
                </h1>
                <p className="max-w-[500px] py-1  text-[#90BD95] font-medium">
                  Delight your guests with our flavors and presentation
                </p>
              </div>
            </div>
            <div data-aos="flip-right" className="bg-[#ffffff] md:w-[220px] w-[160px] rounded-xl  shadow-[#00000056] shadow-2xl md:h-[220px] h-[200px]">
              <div className="flex justify-center items-center pb-2">
                {" "}
                <BsCartCheck className="md:text-[130px] text-[80px] text-green-600 " />
              </div>
              <div className="text-center">
                <h1 className="text-green-400 font-bold md:text-2xl text-xl">
                  Online Ordering
                </h1>
                <p className="max-w-[500px] py-1  text-[#90BD95] font-medium">
                  Explore menu & order using our Online Ordering{" "}
                </p>
              </div>
            </div>
            <div data-aos="flip-left" className="bg-[#ffffff] md:w-[220px] w-[160px] rounded-xl  shadow-[#00000056] shadow-2xl md:h-[220px] h-[200px]">
              <div className="flex justify-center items-center pb-2">
                {" "}
                <BsFillGiftFill className="md:text-[130px] text-[80px] text-green-600 " />
              </div>
              <div className="text-center">
                <h1 className="text-green-400 font-bold md:text-2xl text-xl">
                  Gift Cards
                </h1>
                <p className="max-w-[500px] py-1  text-[#90BD95] font-medium">
                  Give the gift of exceptional dining with Foodi Gift Cards
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
