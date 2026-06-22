import React, { useState } from "react";
import RestaurantsCards from "./RestaurantsCards";
import { useEffect } from "react";
import { Link } from "react-router-dom";

function OnlineFoodDelivery({ data }) {
  return (
    <div>
      <h1 className="font-bold text-4xl mt-5 mb-5">
        Restaurant with Online Food Delivery
      </h1>

      <div className="grid grid-cols-4 gap-10">
        {data?.map((item) => (
          <div className="hover:scale-95 duration-300" key={item?.info?.id}>
            <RestaurantsCards info={item} link={item?.cta?.link} />
          </div>
        ))}
      </div>
    </div>
  );
}


export default OnlineFoodDelivery;
