"use client";

import Image from "next/image";

export const NavBar = () => {
  return (
    <header>
      <div className="navnar fixed top-0 left-0 z-50 w-full bg-black text-white">
        <div className="flex items-center justify-between p-2 md:p-4">
          <button className="p-2">Menu</button>
          <div className="absolute left-1/2 -translate-x-1/2 md:mt-2">
            <Image
              src="/logo.svg"
              alt="VELLURE"
              width={170}
              height={20}
              className="m:w-54 w-44"
            />
          </div>
          <div className="flex">Icons</div>
        </div>
      </div>
    </header>
  );
};
