import React from "react";

const Navbar = () => {
  return (
    <div className="mx-2 md:mx-auto max-w-4xl py-8 px-2 shadow-lg rounded-lg border-1 border-[#34495e] my-4">
      <div className="flex justify-between items-center">
        <h1 className="font-semibold">Crypto</h1>
        <div className="text-sm">
          <a href="https://aliashouri.ir">aliashouri</a>
          <span> | </span>
          <span>React JS</span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
