import React, { useEffect, useState } from "react";
import RestaurantsCards from "./RestaurantsCards";
import { Link } from "react-router-dom";

function TopRestaurant({ data }) {
  const [value, setValue] = useState(0);

  function handleNext() {
    setValue((prev) => prev + 25);
  }
  function handlePrev() {
    setValue((prev) => prev - 25);
  }
  // async function fetchData() {
  //   const data = await fetch(
  //     "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9351929&lng=77.6244807&pageType=DESKTOP_WEB_LISTING",
  //   );
  //   const result = await data.json();
  //   console.log(
  //     result?.data?.cards[2]?.card?.card?.gridElements?.infoWithStyle
  //       ?.restaurants,
  //   );
  //   setData(
  //     result?.data?.cards[2]?.card?.card?.gridElements?.infoWithStyle
  //       ?.restaurants ||
  //       result?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
  //         ?.restaurants ||
  //       [],
  //   );
  // }
  // Put this inside TopRestaurant.jsx, just before the return statement

  console.log(
    data?.map((item) => ({
      name: item.info.name,
      offerHeader: item.info.aggregatedDiscountInfoV3?.header,
      offerSubHeader: item.info.aggregatedDiscountInfoV3?.subHeader,
    })),
  );

  return (
    <div className="mt-14">
      <div className="flex justify-between mt-5">
        <h1 className="font-bold text-4xl ">Top Restaurant in Delhi</h1>

        <div className="flex gap-3">
          <div
            onClick={handlePrev}
            className="bg-gray-200 cursor-pointer rounded-full w-8 h-8 flex items-center justify-center"
          >
            <i className="fi text-2xl mt-1 fi-rr-arrow-small-left"></i>
          </div>
          <div
            onClick={handleNext}
            className="bg-gray-200 cursor-pointer rounded-full w-8 h-8 flex items-center justify-center"
          >
            <i className="fi text-2xl mt-1 fi-rr-arrow-small-right"></i>
          </div>
        </div>
      </div>
      <div
        style={{ translate: `-${value}%` }}
        className={`flex mt-4 gap-5 duration-1000`}
      >
        {data?.map((item) => (
          <div className="hover:scale-95 duration-300" key={item?.info?.id}>
            <RestaurantsCards info={item} link={item?.cta?.link} />
          </div>
        ))}
      </div>
      <hr className="border-t-2 border-gray-300 my-4" />
    </div>
  );
}

export default TopRestaurant;
