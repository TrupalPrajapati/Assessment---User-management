import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto py-4 flex justify-between items-center">
        {/* Logo */}
        <h2 className="text-2xl font-bold text-[#F59635] cursor-pointer">
          TRAWELL
        </h2>

        {/* nav links (if we make whole project then we can call this data dynamically with routes)*/}
        <nav>
          <ul className="flex space-x-8 text-gray-700 font-medium">
            <li className="hover:text-[#F59635] cursor-pointer"><Link to="/home">Home</Link></li>
            <li className="hover:text-[#F59635] cursor-pointer"><Link>About</Link></li>
            <li className="hover:text-[#F59635] cursor-pointer"><Link>Services</Link></li>
            <li className="hover:text-[#F59635] cursor-pointer"><Link>Contact</Link></li>
            <li className="hover:text-[#F59635] cursor-pointer"><Link to="/account">Account</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
