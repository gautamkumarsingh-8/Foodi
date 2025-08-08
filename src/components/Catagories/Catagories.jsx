import React from "react";
import { Category } from "../Catagories/Category";
import { useEffect } from "react";
import Aos from "aos";
import "aos/dist/aos.css";

const Catagories = () => {
    useEffect(() => {
    Aos.init();
  }, []);
  return (
    <section className="mt-10 md:px-30 px-5 md:ml-12 ml-0 ">
      <div className="flex justify-center items-center flex-col pb-8">
        <p className="text-2xl text-red-500 font-serif">Customer Favorites</p>
        <h1 className="md:text-6xl text-4xl text-zinc-900 py-3 font-bold">
          Popular Catagories
        </h1>
      </div>
      <div className=" grid grid-cols-2 lg:grid-cols-4 max-w-[1240px] mx-auto lg:gap-10 gap-2 justify-center items-center">
        {Category.map((data ,index) => {
          return (

            <div key={index} data-aos="flip-left"
     data-aos-easing="ease-out-cubic"
     data-aos-duration="5000" className="bg-[#ffffff] md:w-[200px] w-[160px] rounded-xl  shadow-[#00000056] shadow-2xl md:h-[220px] h-[180px]">
              <div className="bg-[#C1F1C6] md:w-[120px] md:h-[120px] w-[80px] h-[80px] rounded-full m-5 ml-10 flex justify-center items-center">
                <img src={data.img} className="md:max-w-[200px] max-w-[80px] object-contain " />
              </div>
              <div className="flex justify-center flex-col items-center ">
                <h1 className="text-[20px] font-bold">{data.name}</h1>
                <p>{data.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Catagories;
