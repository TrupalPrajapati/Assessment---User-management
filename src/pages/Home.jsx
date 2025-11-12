import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
      <div className="flex flex-col gap-6">
        <h1 className="text-3xl font-bold">Welcome Home — You are logged in</h1>
        <h4>Click here if you want to view and edit your account information. <Link to="/account" className="text-[#F59635]">My Account</Link></h4>
      </div>
    </div>
  );
};

export default Home;
