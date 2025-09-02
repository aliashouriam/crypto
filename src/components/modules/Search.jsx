import React, { useEffect, useState } from "react";
import { searchCoin } from "../../services/cryptoApi";
import { ImSpinner } from "react-icons/im";

function Search({ currency, setCurrency }) {
  const [text, setText] = useState("");
  const [coins, setCoins] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    setCoins([]);
    if (!text) {
      setIsLoading(false);
      return;
    }
    const search = async () => {
      try {
        const res = await fetch(searchCoin(text), {
          signal: controller.signal,
        });
        const json = await res.json();
        console.log(json);
        if (json.coins) {
          setCoins(json.coins);
          setIsLoading(false);
        } else {
          alert(json.status.error_message);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          alert(error.message);
        }
      }
    };

    setIsLoading(true);
    search();
    return () => controller.abort();
  }, [text]);

  return (
    <div className="relative my-4 mx-2">
      <div className="flex space-x-2">
        <input
          type="text"
          className="shadow-md bg-[#2d3436]/10 border-1 border-black/30 outline-none p-2 w-full md:w-80"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="bg-[#2d3436] shadow-md p-2 border-1 border-black/30 cursor-pointer outline-none"
        >
          <option value="usd">USD</option>
          <option value="eur">EUR</option>
          <option value="jpy">JPY</option>
        </select>
      </div>
      {text && isLoading && (
        <div className="absolute top-full bg-[#2d3436] border-1 border-black/30 w-full min-h-20 md:max-w-80 md:max-h-80 overflow-y-auto scrollbar-none z-10">
          <i className="">
            <ImSpinner
              fontSize="2rem"
              color="#2980b9"
              className="animate-spin"
            />
          </i>
        </div>
      )}
      {!isLoading && text && (
        <div className="absolute top-full bg-[#2d3436] border-1 border-black/30 w-full min-h-20 md:max-w-80 md:max-h-80 overflow-y-auto scrollbar-none z-10">
          <ul className="">
            {coins.map((coin) => (
              <li
                key={coin.id}
                className="flex space-x-2 p-2 hover:bg-[#2c3e50] cursor-pointer shadow-md border-b-1 border-black/20"
              >
                <img src={coin.thumb} alt={coin.name} />
                <p className="line-clamp-1">{coin.name}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Search;
