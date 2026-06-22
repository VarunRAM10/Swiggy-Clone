import React from "react";
import { Link, Outlet } from "react-router-dom";

function Head() {
  const navItems = [
    {
      name: "Swiggy Corporate",
      image: "fi-rr-shopping-bag",
    },
    {
      name: "Search",
      image: "fi-rr-search",
    },
    {
      name: "Offers",
      image: "fi-rr-badge-percent",
    },
    {
      name: "Help",
      image: "fi-rr-interrogation",
    },
    {
      name: "Sign in",
      image: "fi-rr-sign-in-alt",
    },
    {
      name: "Cart",
      image: "fi-rr-shopping-cart",
    },
  ];

  return (
    <>

      <div className="w-full shadow-lg h-24 flex items-center justify-center">
        <div className="w-[70%] mx-auto flex items-center justify-between overflow-hidden">
          
          <div className="flex justify-between">
            <Link to="/">
              <img
                className="w-24"
                src="https://1000logos.net/wp-content/uploads/2021/05/Swiggy-emblem.png"
                alt=""
              />
            </Link>
            
            <div className="flex items-center gap-2">
              <p className="font-bold border-b-4 border-black">Others</p>
              <i className="fi mt-2 text-2xl text-orange-500 fi-ts-angle-small-down"></i>
            </div>
          </div>
          
          <div className="flex items-center gap-14">
            {navItems.map((data) => (
              <div key={data.name} className="flex items-center gap-2">
                <i className={`fi mt-1 text-gray-700 text-xl ${data.image}`}></i>
                <p className="text-lg font-medium text-gray-700">{data.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>


      <Outlet />
    </>
  );
}

export default Head;