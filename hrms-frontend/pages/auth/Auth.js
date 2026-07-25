"use client";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { setCookie } from "../../utils/cookieUtils";
import { Tooltip } from "@nextui-org/react";
import { useRouter } from "next/navigation";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
const routes = {
  101: "/head-office",
  202: "/bijli",
  301: "/rmc",
  303: "/suda",
  404: "/dmc",
  601: "/bhilai",
  505: "/dashboard",
};

export default function Authen() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    dept: "",
  });

  const [invalidCred, setInValidCred] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = `${baseUrl}/api/v1/auth/login`;
    const data = {
      email: formData.email,
      password: formData.password,
      zoneId: btoa(formData.dept),
    };

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        toast.error("Invalid Credential");
        setInValidCred(true);
        throw new Error("Invalid Credential");
      }

      if (response.ok) {
        const responseData = await response.json();
        setCookie("accessToken", responseData.accessToken, 1); // Expires in 1 day
        setCookie("user", JSON.stringify(responseData.user), 1); // Expires in 1 day
        setCookie("zone", formData.dept);
        router.push(routes[formData.dept]);
      }
    } catch (error) {
      console.error("Error during login:", error);
    }
  };

  function onChange(e) {
    const { name, value } = e.target;
    setInValidCred(false);
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  return (
    <div
      style={{
        backgroundImage: 'url("/background.png")',
        backgroundRepeat: "no-repeat",
        backgroundSize: "100% 100%",
      }}
      className="relative flex justify-center items-center bg-zinc-100 min-h-screen"
    >
      <div className="left-[20%] absolute bg-slate-50 shadow-md p-6 rounded-lg w-full max-w-md">
        <h2 className="mb-4 font-bold text-zinc-800 text-2xl text-center"></h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-1">
            <label htmlFor="dept" className="font-medium text-zinc-700 text-sm">
              Select Zone
            </label>
            <select
              value={formData.dept}
              name="dept"
              id="dept"
              onChange={onChange}
              className={`form-input p-2 border block w-full rounded-md bg-white ${
                invalidCred ? "border-red-500" : "border-black"
              }`}
            >
              <option value="">--Select--</option>
              <option value="505">ALL</option>
              <option value="101">HO</option>
              <option value="301">RMC</option>
              <option value="404">DMC</option>
              <option value="303">SUDA</option>
              <option value="202">BIJLI</option>
              <option value="601">BHILAI</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="email"
              className="font-medium text-zinc-700 text-sm"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={onChange}
              className={`form-input p-2 border block w-full rounded-md bg-white ${
                invalidCred ? "border-red-500" : "border-black"
              }`}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="password"
              className="font-medium text-zinc-700 text-sm"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={onChange}
              className={`form-input p-2 border block w-full rounded-md bg-white ${
                invalidCred ? "border-red-500" : "border-black"
              }`}
              required
            />
          </div>
          <Tooltip
            isDisabled={formData.dept && formData.password && formData.email}
            color="danger"
            content="Please fill all fields"
          >
            <button
              disabled={!formData.dept || !formData.password || !formData.email}
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 px-4 py-2 rounded-md w-full font-semibold text-white"
            >
              Login
            </button>
          </Tooltip>
        </form>
        <p className="mt-4 text-zinc-700 text-sm">
          Don&apos;t have an account?{" "}
          <a href="#" className="text-blue-500">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
