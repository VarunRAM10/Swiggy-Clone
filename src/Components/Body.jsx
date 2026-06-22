import React, { useEffect, useState } from "react";
import OnYourMind from "./OnYourMind";
import TopRestaurant from "./TopRestaurant";
import OnlineFoodDelivery from "./OnlineFoodDelivery";
import { Link } from "react-router-dom";

function Body() {
  const [topRestaurant, setTopRestaurant] = useState([]);
  const [onYourMind, setOnYourMind] = useState([]);

  async function fetchData() {
    
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.65200&lng=77.16630&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
    );
    const result = await data.json();
    console.log("Swiggy Cards Array:", result?.data?.cards);
    setTopRestaurant(
      result?.data?.cards[2]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants ||
        result?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
          ?.restaurants ||
        [],
    );
    setOnYourMind(result?.data?.cards[0]?.card?.card?.imageGridCards?.info);

    

  }
  useEffect(() => {
    fetchData();
  }, []);


  
  return (
    <div className="w-full">
      <div className="w-[75%] mx-auto mt-3 overflow-hidden gap-3">
        <OnYourMind data={onYourMind} />
        <TopRestaurant data={topRestaurant} />
        <OnlineFoodDelivery data={topRestaurant}/>
      </div>
    </div>
  );
}

export default Body;
