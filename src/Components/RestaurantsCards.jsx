import React from "react";
import { Link } from "react-router-dom";

function RestaurantsCards({ info, link }) {
  
  const actualLink = link || info?.cta?.link || info?.link || "";
  const restaurantSlug = actualLink.split("/").pop();

  return (
    <Link to={`/restaurantMenu/${restaurantSlug}`}>
      <div className="w-[250px] shrink-0 cursor-pointer hover:scale-105 transition-transform">
        
        
        <div className="relative">
          <img
            className="w-full h-[160px] object-cover rounded-2xl"
            src={`https://media-assets.swiggy.com/swiggy/image/upload/${info?.info?.cloudinaryImageId}`}
            alt={info?.info?.name || "Restaurant Image"}
          />
          <div className="absolute bg-gradient-to-t from-black from-1% to-transparent to-40% w-full rounded-2xl h-full top-0"></div>
          <p className="absolute bottom-2 left-2 text-white font-bold text-xl">
            {info?.info?.aggregatedDiscountInfoV3?.header || ""} {" "}
            {info?.info?.aggregatedDiscountInfoV3?.subHeader || ""}
          </p>
        </div>

        
        <div className="mt-3">
          <h2 className="text-lg font-semibold">{info?.info?.name}</h2>
          <p className="flex items-center gap-1 text-base font-semibold">
            <i className="fi fi-ss-circle-star mt-1 text-green-600 text-lg"></i>
            {info?.info?.avgRating} • <span>{info?.info?.sla?.slaString}</span>
          </p>
          <p className="line-clamp-1 text-black/60 font-medium">
            {info?.info?.cuisines?.join(", ")}
          </p>
          <p className="line-clamp-1 text-black/60 font-medium">
            {info?.info?.locality}
          </p>
        </div>

      </div>
    </Link>
  );
}

export default RestaurantsCards;