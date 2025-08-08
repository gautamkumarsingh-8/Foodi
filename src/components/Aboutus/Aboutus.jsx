import One from "../../assets/one.png";
import Two from "../../assets/two.png";
import three from "../../assets/three.png";
import React from "react";
import Chef from "../../assets/Maskgroup.png";
import { FaStar } from "react-icons/fa";
import Aos from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Aboutus = () => {
      useEffect(() => {
    Aos.init();
  }, []);
  return (
    <section className="mt-10 md:px-20 px-5">
      <div className=" max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-2 justify-center items-center gap-10">
        <div className="grid col-span-1 justify-center items-center ">
          <div data-aos="zoom-out-right" className="flex justify-center  md:justify-end w-[320px] h-[320px] md:w-[450px] md:h-[450px] bg-[#39DB4A] rounded-full -z-10 m-">
            <img
              src={Chef}
              alt="hero"
              className="w-full md:max-w-[300px] max-w-[230px] mx-auto object-cover animate-fade flex justify-center items-center md:mr-24 "
            />
          </div>
        </div>

        <div  className=" grid grid-cols-1 ">
          <div>
            <p className="text-2xl text-red-500 font-serif">
              Customer Favorites
            </p>
            <h1 data-aos="fade-right" className="md:text-6xl/15 text-4xl/10  font-bold py-2">
              What Our Customers Say About Us
            </h1>
            <p data-aos="fade-right" className="max-w-[500px] py-2 text-lg text-zinc-800">
              “I had the pleasure of dining at Foodi last night, and I'm still
              raving about the experience! The attention to detail in
              presentation and service was impeccable”
            </p>

            <div className="flex justify-center items-center gap-5">
              <div className="flex justify-center items-center">
                <img src={One} data-aos="zoom-out-right" className="md:max-w-[60px] max-w-[30px] object-contain" />
                <img src={Two} data-aos="zoom-out-right" className="md:max-w-[60px] max-w-[30px] object-contain" />
                <img src={three} data-aos="zoom-out-right" className="md:max-w-[60px] max-w-[30px] object-contain" />
              </div>
              <div>
                <h1 className="md:text-2xl text-xl font-bold">Customer Feedback</h1>
                <div>
                  <div className="flex justify-center items-center md:gap-5 gap-2">
                    <FaStar className="text-yellow-400 animate-pulse" />
                    <p>4.9</p>

                    <p className="text-lg text-zinc-800">18.6k Reviews</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Aboutus;
