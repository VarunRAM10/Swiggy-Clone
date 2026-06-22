import React, { useEffect, useState } from "react";

function OnYourMind({ data }) {
  const [value, setValue] = useState(0);
  // async function fetchData() {
  //   const data = await fetch(
  //     "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9351929&lng=77.6244807&pageType=DESKTOP_WEB_LISTING",
  //   );
  //   const result = await data.json();
  //   // console.log(result?.data?.cards);
  //   setData(result?.data?.cards[0]?.card?.card?.imageGridCards?.info);
  // }
  function handleNext() {
    value >= 124 ? "" : setValue((prev) => prev + 26);
  }

  function handlePrev() {
    value <= 0 ? "" : setValue((prev) => prev - 26);
  }
  return (
    <div>
      <div className="flex justify-between mt-5">
        <h1 className="font-bold text-4xl ">What's on your mind?</h1>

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
        className={`flex mt-4 duration-1000`}
      >
        {data?.map((item) => (
          <img
            key={item.imageId}
            className="w-[150px] shrink-0 cursor-pointer"
            src={`https://media-assets.swiggy.com/swiggy/image/upload/${item.imageId}`}
            alt=""
          />
        ))}
      </div>
      <hr className="border-t-2 border-gray-300 my-4" />
    </div>
  );
}
export default OnYourMind;
