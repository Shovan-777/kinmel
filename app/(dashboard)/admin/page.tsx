"use client";
import { DashboardSidebar, StatsElement } from "@/components";
import React, { useEffect } from "react";


const AdminDashboardPage = () => {
  return (
    <div className="bg-white flex justify-start max-w-screen-2xl mx-auto max-xl:flex-col">
      <DashboardSidebar />
      <div className="flex flex-col items-center ml-5 gap-y-4 w-full max-xl:ml-0 max-xl:px-2 max-xl:mt-5 max-md:gap-y-1">
        This is your admin dashboard
      </div>
    </div>
  );
};

export default AdminDashboardPage;
