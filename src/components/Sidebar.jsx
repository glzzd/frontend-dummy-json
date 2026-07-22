import React from "react";
import menu from "../data/menu";
import SidebarItem from "./SidebarItem";
import useCart from "../hooks/useCart";


const Sidebar = ({ isOpen }) => {
  const {getCartCount} = useCart()
  return (
    <>
    {isOpen && (
    <div
      className="fixed inset-0 z-40 bg-black/40 lg:hidden"
      onClick={() => setIsOpen(false)}
    />
  )}
    <aside
      className={`fixed left-0 top-0 z-50 h-screen w-72 bg-white shadow-lg transition-transform duration-300 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
      >
      <div className="flex h-16 items-center justify-center border-b px-6">
        <div>
          <h1 className="text-xl font-bold text-blue-600 text-center">
            SaturnLabs
          </h1>
          <p className="text-xs font-bold text-blue-600 text-center">
            Sistem idarəetmə paneli
          </p>
        </div>
      </div>

      <nav className="space-y-2 p-4 flex flex-col">
        {menu.map((item) => {
            return (
            
            <SidebarItem key={item.path} item={item} />
          
          );
        })}
      </nav>
    </aside>
        </>
  );
};

export default Sidebar;
