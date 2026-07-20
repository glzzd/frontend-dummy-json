import { Bell, Menu, User } from "lucide-react";
import React from "react";
import useCart from "../hooks/useCart";

const Header = ({ setIsSidebarOpen }) => {
  const {getCartCount} = useCart()

  
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b px-6 bg-white">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsSidebarOpen((prev) => !prev)}
          className="rounded-lg p-2 hover:bg-gray-100"
        >
          <Menu size={22} />
        </button>

        <h2 className="text-xl font-semibold">Məlumat lövhəsi</h2>
      </div>

      <div className="flex items-center gap-4">
        <button className="rounded-full hover:bg-gray-100 p-2 cursor-pointer">
          <Bell size={20} />
        </button>
        <User />
      </div>
    </header>
  );
};

export default Header;
