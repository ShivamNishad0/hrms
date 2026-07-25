// "use client";
// import { Input } from "@nextui-org/react";
// import React, { useState, useEffect } from "react";
// import { FaEye, FaUser, FaEyeSlash } from "react-icons/fa6";

// export default function Login({ isLogin, setIsLogin }) {
//   const [isVisible, setIsVisible] = useState(false);
//   const [isSignUpPressed, setIsSignUpPressed] = useState(false);
//   const [isAnimating, setIsAnimating] = useState(false); // New state for initial animation

//   const toggleVisibility = () => setIsVisible(!isVisible);

//   useEffect(() => {
//     setTimeout(() => setIsAnimating(true), 100); // Delay the initial animation trigger
//   }, []);

//   return (
//     <>
//       <span
//         className={`absolute top-[-4px] right-0 w-[850px] h-[600px] bg-gradient-45deg border-b-3 border-[#0ef] origin-bottom-right transition-transform duration-[1500ms] ease-in-out ${
//           isSignUpPressed || !isAnimating
//             ? "rotate-[0] skew-y-[0]"
//             : "rotate-[10deg] skew-y-[40deg]"
//         }`}
//       ></span>
//       <div className="absolute p-10 pr-[60px] pl-[40px] top-0 w-1/2 h-full text-white gap-4 flex flex-col justify-evenly">
//         <h2
//           className={`text-[32px] text-white text-center translate-x-0 duration-700 ease-in-out ${
//             isSignUpPressed || !isAnimating
//               ? "translate-x-[-120%] opacity-0 blur-md"
//               : "blur-0 opacity-100"
//           }`}
//         >
//           Login
//         </h2>
//         <Input
//           endContent={<FaUser />}
//           classNames={{
//             mainWrapper: "text-white",
//             label:
//               "text-white group-data-[has-value=true]:text-[#0ef] text-base",
//             input:
//               "text-white placeholder:text-white bg-clip-content group-data-[has-value=true]:text-white",
//             innerWrapper: "items-center text-white",
//           }}
//           label="UserName"
//           variant="underlined"
//           className={`transform text-white translate-x-0 duration-700 ease-in-out delay-100 ${
//             isSignUpPressed || !isAnimating
//               ? "translate-x-[-120%] opacity-0 blur-md"
//               : "blur-0 opacity-100"
//           }`}
//         />
//         <Input
//           endContent={
//             <button
//               className="focus:outline-none"
//               type="button"
//               onClick={toggleVisibility}
//             >
//               {isVisible ? <FaEyeSlash /> : <FaEye />}
//             </button>
//           }
//           type={isVisible ? "text" : "password"}
//           classNames={{
//             mainWrapper: "text-white",
//             label:
//               "text-white group-data-[has-value=true]:text-[#0ef] text-base",
//             input:
//               "text-white placeholder:text-white bg-clip-content group-data-[has-value=true]:text-white",
//             innerWrapper: "items-center text-white",
//           }}
//           className={`transform translate-x-0 duration-700 ease-in-out delay-200 ${
//             isSignUpPressed || !isAnimating
//               ? "translate-x-[-120%] opacity-0 blur-md"
//               : "blur-0 opacity-100"
//           }`}
//           label="Password"
//           variant="underlined"
//         />
//         <button
//           variant="bordered"
//           className={`bg-black relative text-white z-20 border-[#0ef] font-semibold h-11 rounded-full w-full transform -translate-y-1/5 before:absolute before:w-full before:h-[300%] before:top-[-100px] before:left-0 before:bg-gradient-to-b before:from-[#081b29] before:via-[#0ef] before:to-[#081b29] before:-z-10 overflow-hidden before:transition before:duration-500 hover:before:top-0 translate-x-0 duration-700 ease-in-out delay-300 ${
//             isSignUpPressed || !isAnimating
//               ? "translate-x-[-120%] opacity-0 blur-md"
//               : "blur-0 opacity-100"
//           }`}
//         >
//           Login
//         </button>
//         <div
//           className={`text-center transform translate-x-0 duration-700 ease-in-out delay-[0.4s] ${
//             isSignUpPressed || !isAnimating
//               ? "translate-x-[-120%] opacity-0 blur-md"
//               : "blur-0 opacity-100"
//           }`}
//         >
//           Don&apos;t have an account?{" "}
//           <button
//             onClick={() => {
//               setIsSignUpPressed(true);
//               setTimeout(() => {
//                 setIsLogin(!isLogin);
//               }, 800);
//             }}
//             className="font-bold text-[#0ef] hover:underline cursor-pointer"
//           >
//             Sign Up
//           </button>
//         </div>
//       </div>
//       <div className="absolute h-full flex flex-col justify-center w-1/2 right-0 text-white top-0 ">
//         <div className="flex justify-end text-right pr-10 pb-[60px] pl-[150px]">
//           <div className="max-w-min flex flex-col">
//             <h2
//               style={{ lineHeight: 1.3 }}
//               className={`font-bold text-4xl uppercase translate-x-0 duration-700 ease-in-out ${
//                 isSignUpPressed || !isAnimating
//                   ? "translate-x-[120%] opacity-0 blur-md"
//                   : "blur-0 opacity-100"
//               }`}
//             >
//               Welcome Back!
//             </h2>
//             <p
//               className={`text-balance text-base translate-x-0 duration-700 ease-in-out ${
//                 isSignUpPressed || !isAnimating
//                   ? "translate-x-[120%] opacity-0 blur-md"
//                   : "blur-0 opacity-100"
//               }`}
//             >
//               We&apos;re excited to see you again! Log in to continue where you
//               left off and explore new features tailored just for you.
//             </p>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// "use client";
// import { Input, Tooltip } from "@nextui-org/react";
// import React, { useState, useEffect } from "react";
// import { FaEye, FaUser, FaEyeSlash } from "react-icons/fa6";
// import toast from "react-hot-toast";
// import { useRouter } from "next/navigation";
// import { setCookie } from "@/utils/cookieUtils";

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
// const routes = {
//   101: "/head-office",
//   202: "/bijli",
//   301: "/rmc",
//   303: "/suda",
//   404: "/dmc",
//   601: "/bhilai",
//   505: "/dashboard",
// };

// export default function Login({ isLogin, setIsLogin }) {
//   const router = useRouter();
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//     dept: "",
//   });
//   const [invalidCred, setInValidCred] = useState(false);
//   const [isVisible, setIsVisible] = useState(false);
//   const [isSignUpPressed, setIsSignUpPressed] = useState(false);
//   const [isAnimating, setIsAnimating] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const toggleVisibility = () => setIsVisible(!isVisible);

//   useEffect(() => {
//     setTimeout(() => setIsAnimating(true), 100);
//   }, []);

//   function onChange(e) {
//     const { name, value } = e.target;
//     setInValidCred(false);
//     setFormData((prevData) => ({
//       ...prevData,
//       [name]: value,
//     }));
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     const url = `${baseUrl}/api/v1/auth/login`;
//     const data = {
//       email: formData.email,
//       password: formData.password,
//       zoneId: btoa(formData.dept),
//     };

//     try {
//       const response = await fetch(url, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(data),
//       });

//       if (!response.ok) {
//         toast.error("Invalid Credential");
//         setInValidCred(true);
//         setLoading(false);
//         return;
//       }

//       const responseData = await response.json();
//       setCookie("accessToken", responseData.accessToken, 1);
//       setCookie("user", JSON.stringify(responseData.user), 1);
//       setCookie("zone", formData.dept);
//       router.push(routes[formData.dept]);
//     } catch (error) {
//       toast.error("Login failed. Please try again.");
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <span
//         className={`absolute top-[-4px] right-0 w-[850px] h-[600px] bg-gradient-45deg border-b-3 border-[#0ef] origin-bottom-right transition-transform duration-[1500ms] ease-in-out ${
//           isSignUpPressed || !isAnimating
//             ? "rotate-[0] skew-y-[0]"
//             : "rotate-[10deg] skew-y-[40deg]"
//         }`}
//       ></span>
//       <div className="absolute p-10 pr-[60px] pl-[40px] top-0 w-1/2 h-full text-white gap-4 flex flex-col justify-evenly">
//         <h2
//           className={`text-[32px] text-white text-center translate-x-0 duration-700 ease-in-out ${
//             isSignUpPressed || !isAnimating
//               ? "translate-x-[-120%] opacity-0 blur-md"
//               : "blur-0 opacity-100"
//           }`}
//         >
//           Login
//         </h2>
//         <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
//           <div>
//             <label
//               htmlFor="dept"
//               className="font-medium text-white text-base mb-1 block"
//             >
//               Select Zone
//             </label>
//             <select
//               value={formData.dept}
//               name="dept"
//               id="dept"
//               onChange={onChange}
//               className={`form-input p-2 border block w-full rounded-md bg-black text-white ${
//                 invalidCred ? "border-red-500" : "border-[#0ef]"
//               }`}
//               required
//             >
//               <option value="">--Select--</option>
//               <option value="505">ALL</option>
//               <option value="101">HO</option>
//               <option value="301">RMC</option>
//               <option value="404">DMC</option>
//               <option value="303">SUDA</option>
//               <option value="202">BIJLI</option>
//               <option value="601">BHILAI</option>
//             </select>
//           </div>
//           <Input
//             endContent={<FaUser />}
//             classNames={{
//               mainWrapper: "text-white",
//               label:
//                 "text-white group-data-[has-value=true]:text-[#0ef] text-base",
//               input:
//                 "text-white placeholder:text-white bg-clip-content group-data-[has-value=true]:text-white",
//               innerWrapper: "items-center text-white",
//             }}
//             label="UserName"
//             variant="underlined"
//             name="email"
//             id="email"
//             type="email"
//             value={formData.email}
//             onChange={onChange}
//             required
//             className={`transform text-white translate-x-0 duration-700 ease-in-out delay-100 ${
//               isSignUpPressed || !isAnimating
//                 ? "translate-x-[-120%] opacity-0 blur-md"
//                 : "blur-0 opacity-100"
//             }`}
//           />
//           <Input
//             endContent={
//               <button
//                 className="focus:outline-none"
//                 type="button"
//                 onClick={toggleVisibility}
//               >
//                 {isVisible ? <FaEyeSlash /> : <FaEye />}
//               </button>
//             }
//             type={isVisible ? "text" : "password"}
//             classNames={{
//               mainWrapper: "text-white",
//               label:
//                 "text-white group-data-[has-value=true]:text-[#0ef] text-base",
//               input:
//                 "text-white placeholder:text-white bg-clip-content group-data-[has-value=true]:text-white",
//               innerWrapper: "items-center text-white",
//             }}
//             name="password"
//             id="password"
//             value={formData.password}
//             onChange={onChange}
//             required
//             className={`transform translate-x-0 duration-700 ease-in-out delay-200 ${
//               isSignUpPressed || !isAnimating
//                 ? "translate-x-[-120%] opacity-0 blur-md"
//                 : "blur-0 opacity-100"
//             }`}
//             label="Password"
//             variant="underlined"
//           />
//           <Tooltip
//             isDisabled={formData.dept && formData.password && formData.email}
//             color="danger"
//             content="Please fill all fields"
//           >
//             <button
//               disabled={
//                 !formData.dept ||
//                 !formData.password ||
//                 !formData.email ||
//                 loading
//               }
//               type="submit"
//               className={`bg-black relative text-white z-20 border-[#0ef] font-semibold h-11 rounded-full w-full transform -translate-y-1/5 before:absolute before:w-full before:h-[300%] before:top-[-100px] before:left-0 before:bg-gradient-to-b before:from-[#081b29] before:via-[#0ef] before:to-[#081b29] before:-z-10 overflow-hidden before:transition before:duration-500 hover:before:top-0 translate-x-0 duration-700 ease-in-out delay-300 ${
//                 isSignUpPressed || !isAnimating
//                   ? "translate-x-[-120%] opacity-0 blur-md"
//                   : "blur-0 opacity-100"
//               }`}
//             >
//               {loading ? "Logging in..." : "Login"}
//             </button>
//           </Tooltip>
//         </form>
//         <div
//           className={`text-center transform translate-x-0 duration-700 ease-in-out delay-[0.4s] ${
//             isSignUpPressed || !isAnimating
//               ? "translate-x-[-120%] opacity-0 blur-md"
//               : "blur-0 opacity-100"
//           }`}
//         >
//           Don&apos;t have an account?{" "}
//           <button
//             onClick={() => {
//               setIsSignUpPressed(true);
//               setTimeout(() => {
//                 setIsLogin(!isLogin);
//               }, 800);
//             }}
//             className="font-bold text-[#0ef] hover:underline cursor-pointer"
//           >
//             Sign Up
//           </button>
//         </div>
//       </div>
//       <div className="absolute h-full flex flex-col justify-center w-1/2 right-0 text-white top-0 ">
//         <div className="flex justify-end text-right pr-10 pb-[60px] pl-[150px]">
//           <div className="max-w-min flex flex-col">
//             <h2
//               style={{ lineHeight: 1.3 }}
//               className={`font-bold text-4xl uppercase translate-x-0 duration-700 ease-in-out ${
//                 isSignUpPressed || !isAnimating
//                   ? "translate-x-[120%] opacity-0 blur-md"
//                   : "blur-0 opacity-100"
//               }`}
//             >
//               Welcome Back!
//             </h2>
//             <p
//               className={`text-balance text-base translate-x-0 duration-700 ease-in-out ${
//                 isSignUpPressed || !isAnimating
//                   ? "translate-x-[120%] opacity-0 blur-md"
//                   : "blur-0 opacity-100"
//               }`}
//             >
//               We&apos;re excited to see you again! Log in to continue where you
//               left off and explore new features tailored just for you.
//             </p>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

"use client";
import React, { useState, useEffect } from "react";
import { FaEye, FaUser, FaEyeSlash } from "react-icons/fa6";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { setCookie } from "@/utils/cookieUtils";
import { Tooltip } from "@nextui-org/react";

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

export default function Login({ isLogin, setIsLogin }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    dept: "",
  });
  const [invalidCred, setInValidCred] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isSignUpPressed, setIsSignUpPressed] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleVisibility = () => setIsVisible(!isVisible);

  useEffect(() => {
    setTimeout(() => setIsAnimating(true), 100);
  }, []);

  function onChange(e) {
    const { name, value } = e.target;
    setInValidCred(false);
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const url = `${baseUrl}/api/v1/auth/login`;
    const data = {
      email: formData.email,
      password: formData.password,
      zoneId: btoa(formData.dept),
    };

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        toast.error("Invalid Credential");
        setInValidCred(true);
        setLoading(false);
        return;
      }

      const responseData = await response.json();
      setCookie("accessToken", responseData.accessToken, 1);
      setCookie("user", JSON.stringify(responseData.user), 1);
      setCookie("zone", formData.dept);
      router.push(routes[formData.dept]);
    } catch (error) {
      toast.error("Login failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <>
      <span
        className={`absolute top-[-4px] right-0 w-[850px] h-[600px] bg-gradient-45deg border-b-3 border-[#0ef] origin-bottom-right transition-transform duration-[1500ms] ease-in-out ${
          isSignUpPressed || !isAnimating
            ? "rotate-[0] skew-y-[0]"
            : "rotate-[10deg] skew-y-[40deg]"
        }`}
      ></span>
      <div className="absolute p-4 pr-[60px] pl-[40px] top-0 w-1/2 h-full text-white gap-4 flex flex-col justify-evenly overflow-y-scroll scrollbar-hide">
        <h2
          className={`text-[32px] text-white text-center translate-x-0 duration-700 ease-in-out ${
            isSignUpPressed || !isAnimating
              ? "translate-x-[-120%] opacity-0 blur-md"
              : "blur-0 opacity-100"
          }`}
        >
          Login
        </h2>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="dept"
              className="font-medium text-white text-base mb-1 block"
            >
              Select Zone
            </label>
            <select
              value={formData.dept}
              name="dept"
              id="dept"
              onChange={onChange}
              className={`form-input p-2 border block w-full rounded-md bg-black text-white ${
                invalidCred ? "border-red-500" : "border-[#0ef]"
              }`}
              required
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
          <div className="relative">
            <label htmlFor="email" className="text-white text-base mb-1 block">
              UserName
            </label>
            <div className="relative">
              <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={onChange}
                required
                className={`w-full px-3 py-2 border-b-2 bg-black text-white rounded-none focus:outline-none focus:border-[#0ef] ${
                  invalidCred ? "border-red-500" : "border-[#0ef]"
                } transform text-white translate-x-0 duration-700 ease-in-out delay-100 ${
                  isSignUpPressed || !isAnimating
                    ? "translate-x-[-120%] opacity-0 blur-md"
                    : "blur-0 opacity-100"
                }`}
                placeholder="Enter your email"
                autoComplete="username"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white pointer-events-none">
                <FaUser />
              </span>
            </div>
          </div>
          <div className="relative">
            <label
              htmlFor="password"
              className="text-white text-base mb-1 block"
            >
              Password
            </label>
            <div className="relative">
              <input
                type={isVisible ? "text" : "password"}
                name="password"
                id="password"
                value={formData.password}
                onChange={onChange}
                required
                className={`w-full px-3 py-2 border-b-2 bg-black text-white rounded-none focus:outline-none focus:border-[#0ef] ${
                  invalidCred ? "border-red-500" : "border-[#0ef]"
                } transform translate-x-0 duration-700 ease-in-out delay-200 ${
                  isSignUpPressed || !isAnimating
                    ? "translate-x-[-120%] opacity-0 blur-md"
                    : "blur-0 opacity-100"
                }`}
                placeholder="Enter your password"
                autoComplete="current-password"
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
          <Tooltip
            isDisabled={formData.dept && formData.password && formData.email}
            color="danger"
            content="Please fill all fields"
          >
            <button
              disabled={
                !formData.dept ||
                !formData.password ||
                !formData.email ||
                loading
              }
              type="submit"
              className={`bg-black relative text-white z-20 border-[#0ef] font-semibold h-11 rounded-full w-full transform -translate-y-1/5 before:absolute before:w-full before:h-[300%] before:top-[-100px] before:left-0 before:bg-gradient-to-b before:from-[#081b29] before:via-[#0ef] before:to-[#081b29] before:-z-10 overflow-hidden before:transition before:duration-500 hover:before:top-0 translate-x-0 duration-700 ease-in-out delay-300 ${
                isSignUpPressed || !isAnimating
                  ? "translate-x-[-120%] opacity-0 blur-md"
                  : "blur-0 opacity-100"
              }`}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </Tooltip>
        </form>
        <div
          className={`text-center transform translate-x-0 duration-700 ease-in-out delay-[0.4s] ${
            isSignUpPressed || !isAnimating
              ? "translate-x-[-120%] opacity-0 blur-md"
              : "blur-0 opacity-100"
          }`}
        >
          Don&apos;t have an account?{" "}
          <button
            onClick={() => {
              setIsSignUpPressed(true);
              setTimeout(() => {
                setIsLogin(!isLogin);
              }, 800);
            }}
            className="font-bold text-[#0ef] hover:underline cursor-pointer"
          >
            Sign Up
          </button>
        </div>
      </div>
      <div className="absolute h-full flex flex-col justify-center w-1/2 right-0 text-white top-0 ">
        <div className="flex justify-end text-right pr-10 pb-[60px] pl-[150px]">
          <div className="max-w-min flex flex-col">
            <h2
              style={{ lineHeight: 1.3 }}
              className={`font-bold text-4xl uppercase translate-x-0 duration-700 ease-in-out ${
                isSignUpPressed || !isAnimating
                  ? "translate-x-[120%] opacity-0 blur-md"
                  : "blur-0 opacity-100"
              }`}
            >
              Welcome Back!
            </h2>
            <p
              className={`text-balance text-base translate-x-0 duration-700 ease-in-out ${
                isSignUpPressed || !isAnimating
                  ? "translate-x-[120%] opacity-0 blur-md"
                  : "blur-0 opacity-100"
              }`}
            >
              We&apos;re excited to see you again! Log in to continue where you
              left off and explore new features tailored just for you.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
