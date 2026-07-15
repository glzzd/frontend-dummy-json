import React from "react";
import { NavLink } from "react-router-dom";


const SidebarItem = ({ item }) => {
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
        </>
      )}
    </NavLink>
  );
};

export default SidebarItem;