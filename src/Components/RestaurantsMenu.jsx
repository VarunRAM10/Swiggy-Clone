import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function RestaurantsMenu() {
  const { id } = useParams();

  let mainID = id?.split("-")?.pop();

  const [resInfo, setResInfo] = useState(null);
  const [menuData, setMenuData] = useState([]);
  const [discountData, setDiscountData] = useState(null);

  async function fetchMenu() {
    try {
      const data = await fetch(
        `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.65200&lng=77.16630&restaurantId=${mainID}`,
      );
      const result = await data.json();

      const restaurantDetails = result?.data?.cards?.find(
        (x) => x?.card?.card?.info,
      )?.card?.card?.info;

      setResInfo(restaurantDetails);

      const menuCategoryCards = result?.data?.cards?.find((x) => x?.groupedCard)
        ?.groupedCard?.cardGroupMap?.REGULAR?.cards;

      const recommendedSection = menuCategoryCards?.find(
        (x) => x?.card?.card?.itemCards,
      )?.card?.card?.itemCards;

      setMenuData(recommendedSection || []);

      const discountDetails = restaurantDetails?.aggregatedDiscountInfoV3;
      setDiscountData(discountDetails || null);
    } catch (error) {
      console.error("Error fetching menu:", error);
    }
  }

  useEffect(() => {
    if (mainID) {
      fetchMenu();
    }
  }, [mainID]);

  return (
    <div className="w-full  ">
      {menuData.length ? (
        <div className=" w-[95%] md:w-[800px] mx-auto pt-8">
          <p className="text-[12px] text-slate-500 ">
            {" "}
            <Link to={"/"}>
              {" "}
              <span className="hover:text-slate-700 hover:cursor-pointer">
                Home
              </span>
            </Link>{" "}
            /{" "}
            <Link to={"/"}>
              {" "}
              <span className="hover:text-slate-700 hover:cursor-pointer">
                {resInfo.city}
              </span>
            </Link>{" "}
            / <span className="text-slate-700">{resInfo.name}</span>
          </p>

          <h1 className="font-bold pt-6 text-2xl">{resInfo.name}</h1>
          <div className="w-full h-[206px] bg-gradient-to-t px-4 pb-4 from-slate-200/70  mt-3 rounded-[30px]">
            <div className="w-full border  border-slate-200/70 rounded-[30px] h-full bg-white ">
              <div className="p-4 w-full">
                <div className="flex items-center gap-1 font-semibold">
                  <i className="fi fi-ss-circle-star mt-1 text-green-600 text-lg"></i>
                  <span>{resInfo.avgRating}</span>
                  <span>({resInfo.totalRatingsString})</span>.
                  <span>{resInfo.costForTwoMessage}</span>
                </div>

                <p className="underline font-semibold text-orange-600 ">
                  {resInfo?.cuisines?.join(", ")}
                </p>

                <div className="flex gap-2 mt-2">
                  <div className="w-[9px] flex flex-col justify-center items-center">
                    <div className="w-[7px] h-[7px] bg-gray-500 rounded-full"></div>
                    <div className="w-[1px] h-[25px] bg-gray-500 "></div>
                    <div className="w-[7px] h-[7px] bg-gray-500 rounded-full"></div>
                  </div>
                  <div className="flex flex-col gap-1 text-sm font-semibold">
                    <p>
                      Outlet{" "}
                      <span className="text-gray-500 font-normal">
                        {resInfo.locality}
                      </span>
                    </p>
                    <p>{resInfo.sla?.slaString}</p>
                  </div>
                </div>
              </div>
              <hr />

              <div className=" w-full">
                <div className="flex items-center p-3">
                  {resInfo.length !== 0 && resInfo?.expectationNotifiers ? (
                    <>
                      <img
                        className="w-6"
                        src={
                          "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_40,h_40/" +
                          resInfo.feeDetails?.icon
                        }
                        alt=""
                      />

                      <span className="text-sm ml-4 text-gray-500 font-normal">
                        {resInfo?.expectationNotifiers[0]?.enrichedText.replace(
                          /<[^>]*>/g,
                          "",
                        )}
                      </span>
                    </>
                  ) : (
                    ""
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="w-full overflow-hidden">
            <div className="flex justify-between mt-8">
              <h1 className="font-bold text-xl">Deals for you</h1>
              <div className="flex gap-3">
                <div
                  onClick={handlePrev}
                  className={
                    ` cursor-pointer rounded-full w-9 h-9 flex justify-center items-center ` +
                    (value <= 0 ? "bg-gray-100" : "bg-gray-200")
                  }
                >
                  <i
                    className={
                      `fi text-2xl mt-1 fi-rr-arrow-small-left ` +
                      (value <= 0 ? "text-gray-300" : "text-gray-800")
                    }
                  ></i>
                </div>
                <div
                  onClick={handleNext}
                  className={
                    ` cursor-pointer rounded-full w-9 h-9 flex justify-center items-center ` +
                    (value >= 124 ? "bg-gray-100" : "bg-gray-200")
                  }
                >
                  <i
                    className={
                      `fi text-2xl mt-1 fi-rr-arrow-small-right ` +
                      (value >= 124 ? "text-gray-300" : "text-gray-800")
                    }
                  ></i>
                </div>
              </div>
            </div>
            <div className="flex gap-4 mt-5">
              {discountData.map((data, i) => (
                <Discount data={data} key={i} />
              ))}
            </div>
          </div>

          <h2 className="text-center mt-5 leading-5">MENU</h2>

          <div className="w-full  mt-5 relative cursor-pointer">
            <div className="w-full p-3 rounded-xl font-semibold text-lg bg-slate-200 text-center ">
              Search for dishes
            </div>
            <i className={"fi fi-rr-search absolute top-3 right-4"}></i>
          </div>

          {topPicksData && (
            <div className="w-full overflow-hidden">
              <div className="flex justify-between mt-8">
                <h1 className="font-bold text-xl">
                  {topPicksData.card.card.title}
                </h1>
                <div className="flex gap-3">
                  <div
                    onClick={handlePrev}
                    className={
                      ` cursor-pointer rounded-full w-9 h-9 flex justify-center items-center ` +
                      (value <= 0 ? "bg-gray-100" : "bg-gray-200")
                    }
                  >
                    <i
                      className={
                        `fi text-2xl mt-1 fi-rr-arrow-small-left ` +
                        (value <= 0 ? "text-gray-300" : "text-gray-800")
                      }
                    ></i>
                  </div>
                  <div
                    onClick={handleNext}
                    className={
                      ` cursor-pointer rounded-full w-9 h-9 flex justify-center items-center ` +
                      (value >= 124 ? "bg-gray-100" : "bg-gray-200")
                    }
                  >
                    <i
                      className={
                        `fi text-2xl mt-1 fi-rr-arrow-small-right ` +
                        (value >= 124 ? "text-gray-300" : "text-gray-800")
                      }
                    ></i>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 mt-5">
                {topPicksData.card.card.carousel.map(
                  ({
                    creativeId,
                    dish: {
                      info: { defaultPrice, price, id },
                    },
                  }) => (
                    // console.log(creativeId)
                    <div key={id} className="min-w-[400px] relative h-[405px]">
                      <img
                        className="w-full h-full"
                        src={
                          "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_292,h_300/" +
                          creativeId
                        }
                        alt=""
                      />
                      <div className="absolute bottom-4 text-white flex justify-between w-full px-5">
                        <p className="">₹{defaultPrice / 100 || price / 100}</p>
                        <button className=" px-10 py-2 font-bold text-green-400 bg-white rounded-xl">
                          Add
                        </button>
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>
          )}

          <div>
            {menuData.map(({ card: { card } }, i) => (
              <MenuCard card={card} key={i} resInfo={resInfo} />
            ))}
          </div>
        </div>
      ) : (
        <MenuShimmer />
      )}
    </div>
  );
}

export default RestaurantsMenu;
