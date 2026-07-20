import React from "react";
import { NavLink } from "react-router-dom";
import useCart from "../hooks/useCart";


const SidebarItem = ({ item }) => {
 
  const {getCartCount}=useCart()
  
  
  
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      className={({ isActive }) =>
        `group flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 ${
          isActive
            ? "bg-blue-600 text-white"
            : "text-gray-600 hover:bg-gray-100"
        }`
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            size={20}
            className={`transition-colors duration-200 ${
              isActive
                ? "text-white"
                : "text-slate-500 group-hover:text-blue-600"
            }`}
          />

          <span>{item.title}</span>
          {item.path === "/cart" && getCartCount() > 0 && (
            <span className="bg-red-600 text-white rounded-full p-1">

            {getCartCount()}
            </span>
          )}
          
        </>
      )}
    </NavLink>
  );
};

export default SidebarItem;