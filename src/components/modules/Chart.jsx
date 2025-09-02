import React, { useState } from "react";
import { IoClose } from "react-icons/io5";
import { convertData } from "../../helpers/convertData";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function Chart({ chart, setChart }) {
  const [type, setType] = useState("prices");

  const typeHandler = (event) => {
    if (event.target.tagName === "BUTTON") {
      const newType = event.target.innerText.toLowerCase().replace(" ", "_");
      setType(newType);
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full h-screen backdrop-blur-xs z-50">
      {/* Close Button */}
      <div className="absolute top-4 left-4 md:top-10 md:left-10">
        <IoClose
          onClick={() => setChart(null)}
          fontSize="2rem"
          className="bg-red-600 text-white rounded-full p-1 cursor-pointer"
        />
      </div>

      {/* Modal Container */}
      <div className="flex justify-center items-center w-full h-screen px-2">
        <div
          className="flex flex-col justify-between gap-y-4 w-full max-w-[760px] h-[70vh] md:h-[450px] 
                        bg-[#2d3436] shadow-md border border-black/30 p-4 md:p-8 rounded-2xl"
        >
          {/* Header */}
          <div className="flex items-center space-x-3 md:mb-4">
            <img
              src={chart.coin.image}
              alt={chart.coin.name}
              className="w-8 md:w-10"
            />
            <h1 className="text-lg md:text-xl font-semibold">
              {chart.coin.name}
            </h1>
          </div>

          {/* Chart */}
          <div className="flex-1 min-h-[200px]">
            <ChartComponents chart={convertData(chart, type)} type={type} />
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap justify-around gap-2 md:gap-4 mt-2">
            <button
              className={`px-3 py-1 shadow-md border border-black/10 rounded-md text-sm 
                          ${type === "prices" ? "bg-[#2c3e50]" : ""}`}
              onClick={typeHandler}
            >
              prices
            </button>
            <button
              className={`px-3 py-1 shadow-md border border-black/10 rounded-md text-sm 
                          ${type === "market_caps" ? "bg-[#2c3e50]" : ""}`}
              onClick={typeHandler}
            >
              market caps
            </button>
            <button
              className={`px-3 py-1 shadow-md border border-black/10 rounded-md text-sm 
                          ${type === "total_volumes" ? "bg-[#2c3e50]" : ""}`}
              onClick={typeHandler}
            >
              total volumes
            </button>
          </div>

          {/* Info Section */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2 md:gap-4 font-semibold">
            <div className="flex space-x-2">
              <p className="text-[#d596ff]">Prices:</p>
              <span>${chart.coin.current_price.toLocaleString()}</span>
            </div>
            <div className="flex space-x-2">
              <p className="text-[#d596ff]">ATH:</p>
              <span>${chart.coin.ath.toLocaleString()}</span>
            </div>
            <div className="flex space-x-2">
              <p className="text-[#d596ff]">Market Cap:</p>
              <span>${chart.coin.market_cap.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chart;

const ChartComponents = ({ chart, type }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={chart}>
        <Line type="monotone" dataKey={type} stroke="#3874ff" strokeWidth={2} />
        <CartesianGrid stroke="#404042" />
        <YAxis dataKey={type} domain={["auto", "auto"]} />
        <XAxis dataKey="date" hide />
        <Legend />
        <Tooltip />
      </LineChart>
    </ResponsiveContainer>
  );
};
