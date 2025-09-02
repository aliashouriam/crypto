import React from "react";
import { ImSpinner } from "react-icons/im";

import chartUp from "../../assets/chart-up.svg";
import chartDown from "../../assets/chart-down.svg";
import { marketChart } from "../../services/cryptoApi";

const TableCoin = ({ coins, isLoading, setChart }) => {
  return (
    <div className="relative overflow-x-auto mx-2">
      {isLoading ? (
        <div className="flex justify-center items-center w-full h-screen">
          <i className="">
            <ImSpinner fontSize="3rem" className="animate-spin" />
          </i>
        </div>
      ) : (
        <table className="w-full text-xs md:text-md text-left">
          <thead className="shadow-md border-b-1 border-white/20">
            <tr
              className="
              [&>th]:p-2 [&>th]:md:px-6 [&>th]:md:py-4
            "
            >
              <th scope="col">Coin</th>
              <th scope="col">Name</th>
              <th scope="col">Price</th>
              <th scope="col">24h</th>
              <th scope="col">Total Volume</th>
              <th scope="col">chart</th>
            </tr>
          </thead>
          <tbody className="">
            {coins.map((coin, index) => (
              <TableRow key={index} coin={coin} setChart={setChart} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TableCoin;

const TableRow = ({ coin, setChart }) => {
  const {
    id,
    name,
    image,
    symbol,
    total_volume,
    current_price,
    price_change_percentage_24h: price_change,
  } = coin;

  const showHandler = async () => {
    try {
      const res = await fetch(marketChart(id));
      const json = await res.json();
      setChart({ ...json, coin });
    } catch (error) {
      setChart(null);
    }
  };

  return (
    <tr
      className="border-b-1 border-[#0000003a] text-gray-300 shadow-md
    [&>td]:p-2 [&>td]:md:px-6 [&>td]:md:py-4 
    "
    >
      <td scope="row">
        <div
          className="flex items-center space-x-2 cursor-pointer"
          onClick={showHandler}
        >
          <img src={image} alt={symbol} className="w-6" />
          <span className="text-white">{symbol.toUpperCase()}</span>
        </div>
      </td>
      <td scope="row" className="">
        {name}
      </td>
      <td scope="row">${current_price.toLocaleString()}</td>
      <td
        scope="row"
        className={`${
          price_change > 0 ? "text-green-600" : "text-red-600"
        } font-bold px-6 py-4`}
      >
        {price_change?.toFixed(2)}%
      </td>
      <td scope="row">${total_volume.toLocaleString()}</td>
      <td scope="row">
        <img src={price_change > 0 ? chartUp : chartDown} alt="" />
      </td>
    </tr>
  );
};
