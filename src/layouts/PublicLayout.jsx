import React from "react";
import { Outlet } from "react-router-dom";

const PublicLayout = () => {
  return (
    <main className="min-h-screen bg-[#101828] flex justify-center items-center">
      <Outlet />
    </main>
  );
};

export default PublicLayout;
