import React from "react";
import { FaFacebook } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";
import Aos from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Footer = () => {
     useEffect(() => {
        Aos.init();
      }, []);
  return (
    
    <section className="px-5 md:px-20 mt-10 bg-white">
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-20">
        {/* Logo & Tagline */}
        <div className="flex justify-center md:justify-start">
          <div>
            <h1 data-aos="fade-right" className="text-3xl font-bold font-sans">
              <span className="px-2 bg-[#39DB4A] text-white rounded-[4px]">F</span>
              OODI
            </h1>
            <p  data-aos="fade-right" className="py-6 text-zinc-800 text-lg max-w-xs">
              Savor the artistry where every dish is a culinary masterpiece.
            </p>
          </div>
        </div>

        {/* Useful Links */}
        <div data-aos="zoom-in" className="text-center md:text-left">
          <h2 className="font-bold text-2xl pb-3">Useful Links</h2>
          <ul className="space-y-2 text-lg">
            <li>About us</li>
            <li>Events</li>
            <li>Blogs</li>
            <li>FAQ</li>
          </ul>
        </div>

        {/* Main Menu */}
        <div data-aos="zoom-in" className="text-center md:text-left">
          <h2 className="font-bold text-2xl pb-3">Main Menu</h2>
          <ul className="space-y-2 text-lg">
            <li>Home</li>
            <li>Offers</li>
            <li>Menus</li>
            <li>Reservation</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div data-aos="zoom-in" className="text-center md:text-left">
          <h2 className="font-bold text-2xl pb-3">Contact Us</h2>
          <p className="pb-2 text-sm md:text-base">gautamsingh802114@email.com</p>
          <p className="pb-2 text-lg">+91 950 8440 929</p>
          <p className="pb-2 text-lg">Social Media</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className=" max-w-[1240px] mx-auto flex flex-col md:flex-row items-center justify-between gap-5 mt-10 pb-5 border-t pt-5">
        {/* Social Icons */}
        <div className="flex justify-center text-3xl gap-4 " data-aos="fade-up"
     data-aos-anchor-placement="top-bottom">
          <FaFacebook className="text-blue-600 cursor-pointer" />
          <RiInstagramFill className="text-[#ff0485] cursor-pointer" />
          <FaTwitter className="text-[#0db2ff] cursor-pointer" />
          <FaYoutube className="text-[#ff0000] cursor-pointer" />
        </div>

        {/* Copyright */}
        <p className="text-center text-sm md:text-base text-zinc-600">
          © 2025 Dscode | All rights reserved.
        </p>
      </div>
    </section>
  );
};

export default Footer;
