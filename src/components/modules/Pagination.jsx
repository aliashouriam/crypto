import React, { useState } from "react";

function Pagination({ page, setPage }) {
  const previousHandler = () => {
    if (page <= 1) return;
    setPage((page) => page - 1);
  };

  const nextHandler = () => {
    setPage((page) => page + 1);
  };

  return (
    <div className="flex justify-center">
      <div
        className="my-4 space-x-1 md:space-x-4
        [&>button]:px-2 
        [&>button]:py-1 
        [&>button]:rounded 
        [&>button]:shadow-md
        [&>button]:border-1
        [&>button]:border-black/30
        [&>button]:font-semibold
        text-white
        "
      >
        <button
          onClick={previousHandler}
          className="cursor-pointer text-xs md:text-md"
        >
          previous
        </button>
        <button
          onClick={() => setPage(1)}
          className={`${
            page === 1 && "bg-[#34495e]"
          } cursor-pointer text-xs md:text-md`}
        >
          1
        </button>
        <button
          onClick={() => setPage(2)}
          className={`${
            page === 2 && "bg-[#34495e]"
          } cursor-pointer text-xs md:text-md`}
        >
          2
        </button>
        {page > 2 && page < 9 && (
          <>
            <span>...</span>
            <p className="inline-block bg-[#34495e] text-xs md:text-md px-2 py-1 rounded font-semibold">
              {page}
            </p>
          </>
        )}
        <span>...</span>
        <button
          onClick={() => setPage(9)}
          className={`${
            page === 9 && "bg-[#34495e]"
          } cursor-pointer text-xs md:text-md`}
        >
          9
        </button>
        <button
          onClick={() => setPage(10)}
          className={`${
            page === 10 && "bg-[#34495e]"
          } cursor-pointer text-xs md:text-md`}
        >
          10
        </button>
        <button
          onClick={nextHandler}
          className="cursor-pointer text-xs md:text-md"
        >
          next
        </button>
      </div>
    </div>
  );
}

export default Pagination;
