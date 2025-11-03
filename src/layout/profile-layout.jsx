import React from "react";
import { Outlet } from "react-router-dom";
import { ProfileHead } from "./profile/profile-head";
import { ProfileBar } from "./profile/profile-bar";

export const ProfileLayout = () => {

  return (
    <div className="bg-gray-100 pt-[55px]">
      <div className="container">
        <ProfileHead />
        <div className="flex gap-9">
          <ProfileBar />
          <Outlet />
        </div>
      </div>
    </div>
  );
};
