import React, { useState } from "react";
import { Link} from 'react-scroll';
import { FiPhoneCall } from "react-icons/fi";
import { IoMdSearch } from "react-icons/io";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { IoIosMenu } from "react-icons/io";
import { IoCloseSharp } from "react-icons/io5";
const Navbar = () => {
  const [OpenMenu, setOpenMenu] = useState(false);

  return (
    // https://www.tailwindcss-animated.com/
    <header className="bg-green-50 md:bg-white fixed top-0 w-full h-[70px] z-50">
      <nav className="max-w-[1240px] mx-auto flex justify-between items-center md:px-10 px-3 py-5 ">
        <Link>
          <h1 className="text-3xl  font-bold font-sans ">
            <span className="font-sans px-2 bg-[#39DB4A] text-white rounded-[4px] ">
              F
            </span>
            OODI
          </h1>
        </Link>
        <ul className="md:flex hidden justify-center items-center gap-6">
          <li className="font-sans text-xl font-medium  text-[#39DB4A] hover:text-[#39db49a5] ">
            <Link>Home</Link>
          </li>
          <li className="font-sans text-xl font-medium text-zinc-800 hover:text-[#39db49f2]">
            <Link>Menu</Link>
          </li>
          <li className="font-sans text-xl font-medium text-zinc-800 hover:text-[#39db49f2] ">
            <Link>Services</Link>
          </li>
          <li className="font-sans text-xl font-medium text-zinc-800 hover:text-[#39db49f2]">
            <Link>Offers</Link>
          </li>
        </ul>
        {/* Responsive Navbar */}
        <ul className={` duration-400 md:hidden justify-center items-center gap-6 fixed top-30 bg-[#2dd43ef6] 
            w-[330px] h-[200px] shadow-2xl rounded-3xl pt-2 ml-4
           ${OpenMenu ? "left-[0]" :"left-[100%]"} `}>
          <li className="font-sans text-xl font-medium  text-[#ffffff] pl-36 pb-6">
            <Link>Home</Link>
          </li>
          <li className="font-sans text-xl font-medium text-[#ffffff]  pl-36 pb-6">
            <Link>Menu</Link>
          </li>
          <li className="font-sans text-xl font-medium  text-[#ffffff]  pl-36 pb-6 ">
            <Link>Services</Link>
          </li>
          <li className="font-sans text-xl font-medium text-[#ffffff]  pl-36 pb-6">
            <Link>Offers</Link>
          </li>
        </ul>
        <div className="flex justify-center  items-center gap-5 ">
          <Link>
            <div className="flex justify-end items-center md:gap-6 gap-3 text-3xl">
              <IoMdSearch />
              <RiShoppingBag4Fill />
            </div>
          </Link>
          <Link>
            <div className="hidden md:flex justify-center items-center md:gap-3 gap-2 md:text-xl text-[18px] bg-[#39DB4A] hover:bg-green-400 text-white rounded-full md:px-4 px-2 md:py-2 py-1 font-sans">
              <p>
                <FiPhoneCall />
              </p>
              <h1>Contact</h1>
            </div>
          </Link>
          <div className="text-4xl font-bold flex md:hidden justify-center items-center ">
            {OpenMenu ? (
              <IoCloseSharp onClick={() => setOpenMenu(!OpenMenu)} />
            ) : (
              <IoIosMenu onClick={() => setOpenMenu(!OpenMenu)} />
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
