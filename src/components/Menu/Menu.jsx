import React, { useEffect } from "react";
import { FaStar } from "react-icons/fa";
import { Datamenu } from "../Menu/Datamenu";
import Aos from "aos";
import 'aos/dist/aos.css';
import { Link } from "react-scroll";
const Menu = () => {
  useEffect(() => {
    Aos.init();
  }, []);
  return (
    <section  className="mt-10 md:px-30 px-5 lg:ml-12 ml-2   ">
      <div className="flex justify-center items-center flex-col ">
        <p className="text-red-600 font-bold font-sans text-3xl ">
          Special Dishes
        </p>
        <br />
        <h1 className="md:text-5xl/15 text-4xl pb-10 font-bold" data-aos="fade-right">
          Standout Dishes <br /> From Our Menu
        </h1>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3  max-w-[1240px] mx-auto lg:gap-10 gap-2 justify-center  items-center  ">
        {Datamenu.map((items, index) => {
          return (
            <div
             data-aos="zoom-in"
              key={index}
              className=" bg-[#ffffff] md:w-[300px] w-[300px] rounded-xl  shadow-[#00000056] shadow-2xl md:h-[310px] h-[320px]"
            >
              <div className="flex justify-center items-center">
                <img src={items.img} className="max-w-[200px] object-cover " />
              </div>
              <div className="px-4">
                <h1 className="font-bold text-lg/10">{items.name}</h1>
                <p className="text-zinc-800">{items.description}</p>
              </div>
              <div className="flex gap-40 p-4">
                <h2 className="font-bold">
                  <span className="text-red-500 ">$</span>
                  {items.price}
                </h2>
                <div className="flex justify-center items-center">
                  <FaStar className="text-yellow-400 animate-pulse" />
                  <p>{items.rating}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Menu;
