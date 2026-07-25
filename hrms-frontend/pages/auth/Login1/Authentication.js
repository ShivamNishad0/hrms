"use client";
import React, { useState } from "react";
import SignUp from "./SignUp";
import Login from "./Login";

export default function Authentication() {
  const [isLogin, setIsLogin] = useState(true);
  return (
    <div className="relative w-full max-w-[95vw] sm:max-w-[600px] md:max-w-[750px] h-auto min-h-[450px] sm:h-[450px] bg-transparent border-2 overflow-hidden border-[#0ef] shadow-custom-glow">
      {!isLogin ? (
        <SignUp isLogin={isLogin} setIsLogin={setIsLogin} />
      ) : (
        <Login isLogin={isLogin} setIsLogin={setIsLogin} />
      )}
    </div>
  );
}
