import React from "react";
import { Outlet } from "react-router-dom";

const PrivateLayout = () => {
  return (
    <main className="min-h-screen bg-slate-100">
      <Outlet />
    </main>
  );
};

export default PrivateLayout;
