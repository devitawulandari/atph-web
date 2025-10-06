import { MenuIcon, X } from 'lucide-react';
import React, { useState } from 'react';

const navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="z-10 border-b-2 border-white flex bg-green-700 w-screen h-16 fixed top-0 left-0 items-center justify-between px-4">
        <div className="text-white font-bold text-2x1">ATPH NEWS</div>

        <ul className="hidden ga-2 text-white md:flex">
          <li>
            <a href="">Home</a>
          </li>
          <li>
            <a href="">News</a>
          </li>
        </ul>

        <button className="md:hidden inline-flex w-6 h-6 relative cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          <MenuIcon className={`text-white w-6 h-6 absolute transition-all duration-200 ${isOpen ? 'opacity-0 rotate-90 ' : 'opacity-100 rotate-0 '}`} />
          <X className={` text-withe w-6 h-6 absolute transition-all duration-200 ${isOpen ? 'opacity-100 rotate-90' : 'opacity-0 rotate-0'}`} />
        </button>
      </nav>

      <div className={`absolute left-0 w-screen py-4 bg-blue-950 z-o transition-all duration-200 ${isOpen ? 'top-16' : '-top-96'}`}>
        <ul className="flex flex-col text-white items-center gap-4">
          <li>
            <a href="">Home</a>
          </li>
          <li>
            <a href="">News</a>
          </li>
        </ul>
      </div>
    </>
  );
};

export default navbar;
