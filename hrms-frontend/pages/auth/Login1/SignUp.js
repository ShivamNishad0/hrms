"use client";
import React, { useState, useEffect } from "react";
import {
  FaEye,
  FaUser,
  FaEnvelope,
  FaEyeSlash,
  FaPhone,
} from "react-icons/fa6";
import toast from "react-hot-toast";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export default function SignUp({ isLogin, setIsLogin }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isReVisible, setIsReVisible] = useState(false);
  const [isLoginPressed, setIsLoginPressed] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    mobile: "",
    gender: "",
    password: "",
    rePassword: "",
    zoneId: "",
  });

  const [passwordError, setPasswordError] = useState("");

  const toggleVisibility = () => setIsVisible(!isVisible);
  const toggleReVisibility = () => setIsReVisible(!isReVisible);

  useEffect(() => {
    setTimeout(() => setIsAnimating(true), 100);
  }, []);

  function onChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "zoneId" && value !== "" ? Number(value) : value,
    }));

    // Password match validation
    if (name === "rePassword" || (name === "password" && formData.rePassword)) {
      if (name === "rePassword" && value !== formData.password) {
        setPasswordError("Passwords do not match");
      } else if (
        name === "password" &&
        formData.rePassword &&
        formData.rePassword !== value
      ) {
        setPasswordError("Passwords do not match");
      } else {
        setPasswordError("");
      }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.rePassword) {
      setPasswordError("Passwords do not match");
      return;
    }
    // setLoading(true);
    const url = `${baseUrl}/api/v1/auth/signup`;

    // Remove rePassword before sending
    const { rePassword, ...submitData } = formData;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submitData),
      });

      if (!response.ok) {
        toast.error("Sign up failed. Please check your details.");
        setLoading(false);
        return;
      }

      toast.success("Sign up successful! Please login.");
      // setLoading(false);
      // setIsLoginPressed(true);
      // setTimeout(() => {
      //   setIsLogin(true);
      // }, 800);
    } catch (error) {
      toast.error("Sign up failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <>
      <span
        className={`absolute top-[-4px] left-0 w-[850px] h-[600px] bg-gradient-45deg border-b-3 border-[#0ef] origin-bottom-left transition-transform duration-[1500ms] ease-in-out ${
          isLoginPressed || !isAnimating
            ? "rotate-[0] skew-y-[0]"
            : "rotate-[-10deg] skew-y-[-40deg]"
        }`}
      ></span>
      <div className="absolute h-full flex flex-col justify-center w-1/2 left-0 text-white top-0 ">
        <div className="flex flex-col gap-8 text-left pr-[150px] pb-[60px] pl-10">
          <div className="flex flex-col">
            <h2
              style={{ lineHeight: 1.3 }}
              className={`font-bold text-4xl uppercase transform duration-700 ease-in-out ${
                isLoginPressed || !isAnimating
                  ? "translate-x-[120%] opacity-0 blur-md"
                  : "translate-x-0 opacity-100 blur-0"
              }`}
            >
              WELCOME
            </h2>
            <p
              className={`text-balance text-base transform duration-700 ease-in-out ${
                isLoginPressed || !isAnimating
                  ? "translate-x-[120%] opacity-0 blur-md"
                  : "translate-x-0 opacity-100 blur-0"
              }`}
            >
              Fill out the form below to add a new employee to the HRMS system.
            </p>
          </div>
          <div
            className={`text-center transform duration-700 ease-in-out ${
              isLoginPressed || !isAnimating
                ? "translate-x-[120%] opacity-0 blur-md"
                : "translate-x-0 opacity-100 blur-0"
            }`}
          >
            Already have an account?{" "}
            <span
              onClick={() => {
                setIsLoginPressed(true);
                setTimeout(() => {
                  setIsLogin(!isLogin);
                }, 800);
              }}
              className="font-bold text-[#0ef] hover:underline cursor-pointer"
            >
              Login
            </span>
          </div>
        </div>
      </div>
      <div className="absolute right-0 p-10 pr-[60px] pl-[40px] top-0 w-1/2 h-full text-white gap-4 flex flex-col justify-evenly">
        <h2
          className={`text-[32px] text-white text-center transform duration-700 ease-in-out ${
            isLoginPressed || !isAnimating
              ? "translate-x-[120%] opacity-0 blur-md"
              : "translate-x-0 opacity-100 blur-0"
          }`}
        >
          REGISTER
        </h2>
        <form
          className="flex flex-col gap-4 overflow-y-scroll h-full scrollbar-hide"
          onSubmit={handleSubmit}
        >
          <div className="relative">
            <label className="text-white text-base mb-1 block">UserName</label>
            <div className="relative">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={onChange}
                required
                className="w-full px-3 py-2 border-b-2 bg-black text-white rounded-none focus:outline-none focus:border-[#0ef]"
                placeholder="Enter your name"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white pointer-events-none">
                <FaUser />
              </span>
            </div>
          </div>
          <div className="relative">
            <label className="text-white text-base mb-1 block">Email</label>
            <div className="relative">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={onChange}
                required
                className="w-full px-3 py-2 border-b-2 bg-black text-white rounded-none focus:outline-none focus:border-[#0ef]"
                placeholder="Enter your email"
                autoComplete="email"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white pointer-events-none">
                <FaEnvelope />
              </span>
            </div>
          </div>
          <div className="relative">
            <label className="text-white text-base mb-1 block">Mobile</label>
            <div className="relative">
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={onChange}
                required
                className="w-full px-3 py-2 border-b-2 bg-black text-white rounded-none focus:outline-none focus:border-[#0ef]"
                placeholder="Enter your mobile"
                autoComplete="tel"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white pointer-events-none">
                <FaPhone />
              </span>
            </div>
          </div>
          <div>
            <label className="text-white text-base mb-1 block">Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={onChange}
              required
              className="form-input p-2 border block w-full rounded-md bg-black text-white border-[#0ef]"
            >
              <option value="">--Select Gender--</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
          </div>
          <div>
            <label className="text-white text-base mb-1 block">Zone</label>
            <select
              name="zoneId"
              value={formData.zoneId}
              onChange={onChange}
              required
              className="form-input p-2 border block w-full rounded-md bg-black text-white border-[#0ef]"
            >
              <option value="">--Select Zone--</option>
              <option value={505}>ALL</option>
              <option value={101}>HO</option>
              <option value={301}>RMC</option>
              <option value={404}>DMC</option>
              <option value={303}>SUDA</option>
              <option value={202}>BIJLI</option>
              <option value={601}>BHILAI</option>
            </select>
          </div>
          <div className="relative">
            <label className="text-white text-base mb-1 block">Password</label>
            <div className="relative">
              <input
                type={isVisible ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={onChange}
                required
                className="w-full px-3 py-2 border-b-2 bg-black text-white rounded-none focus:outline-none focus:border-[#0ef]"
                placeholder="Enter your password"
                autoComplete="new-password"
              />
              <button
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white focus:outline-none"
                type="button"
                onClick={toggleVisibility}
                tabIndex={-1}
              >
                {isVisible ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>
          <div className="relative">
            <label className="text-white text-base mb-1 block">
              Re-enter Password
            </label>
            <div className="relative">
              <input
                type={isReVisible ? "text" : "password"}
                name="rePassword"
                value={formData.rePassword}
                onChange={onChange}
                required
                className={`w-full px-3 py-2 border-b-2 bg-black text-white rounded-none focus:outline-none focus:border-[#0ef] ${
                  passwordError ? "border-red-500" : ""
                }`}
                placeholder="Re-enter your password"
                autoComplete="new-password"
              />
              <button
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white focus:outline-none"
                type="button"
                onClick={toggleReVisibility}
                tabIndex={-1}
              >
                {isReVisible ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {passwordError && (
              <span className="text-red-400 text-xs mt-1 block">
                {passwordError}
              </span>
            )}
          </div>
          <div className="relative">
            <button
              type="submit"
              disabled={loading}
              className={`bg-black relative text-white z-20 border-[#0ef] font-semibold h-11 rounded-full w-full transform -translate-y-1/5 before:absolute before:w-full before:h-[300%] before:top-[-100px] before:left-0 before:bg-gradient-to-b before:from-[#081b29] before:via-[#0ef] before:to-[#081b29] before:-z-10 overflow-hidden before:transition before:duration-500 hover:before:top-0 translate-x-0 duration-700 ease-in-out ${
                isLoginPressed || !isAnimating
                  ? "translate-x-[120%] opacity-0 blur-md"
                  : "blur-0 opacity-100"
              }`}
            >
              {loading ? "Signing up..." : "Sign Up"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
