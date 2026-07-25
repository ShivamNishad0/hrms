// "use client";

// import Image from "next/image";
// import React, { useState } from "react";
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

// const Login2 = () => {
//   const router = useRouter();
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//     dept: "",
//   });
//   const [invalidCred, setInValidCred] = useState(false);
//   const [loading, setLoading] = useState(false);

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

//   const onChange = (e) => {
//     const { name, value } = e.target;
//     setInValidCred(false);
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   return (
//     <section className="relative flex justify-center items-center w-full h-screen overflow-hidden">
//       {/* Falling Leaves */}
//       {/* <div className="absolute w-full h-screen flex justify-center items-center z-40 pointer-events-none">
//         <div className="absolute w-full h-full top-0 left-0 pointer-events-none">
//           <div className="absolute left-[20%] animate-leaf1 z-50">
//             <Image src="/leaf_01.png" alt="leaf" width={50} height={50} />
//           </div>
//           <div className="absolute left-[50%] animate-leaf2 z-50">
//             <Image src="/leaf_02.png" alt="leaf" width={50} height={50} />
//           </div>
//           <div className="absolute left-[70%] animate-leaf3 z-50">
//             <Image src="/leaf_03.png" alt="leaf" width={50} height={50} />
//           </div>
//           <div className="absolute left-[5%] animate-leaf4 z-50">
//             <Image src="/leaf_04.png" alt="leaf" width={50} height={50} />
//           </div>
//         </div>
//       </div> */}

//       {/* Background */}
//       {/* <Image
//         src="/bg.jpg"
//         alt="Background"
//         fill
//         priority
//         className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none z-0"
//       /> */}

//       {/* Trees */}
//       {/* <Image
//         src="/trees.png"
//         alt="Trees"
//         fill
//         className="absolute top-0 left-0 w-full h-full object-cover z-50 pointer-events-none"
//       /> */}

//       {/* Moving Girl */}
//       <div className="absolute scale-[0.65] animate-girl z-30 pointer-events-none">
//         <Image src="/girl.png" alt="Girl" width={300} height={600} />
//       </div>

//       {/* Login Form */}
//       <form
//         className="relative p-16 bg-white/25 backdrop-blur-xl border border-white/50 rounded-2xl w-[500px] flex flex-col gap-8 shadow-2xl z-30"
//         onSubmit={handleSubmit}
//       >
//         <h2 className="text-4xl font-semibold text-center text-[#8f2c24]">
//           Sign In
//         </h2>

//         {/* Zone Select */}
//         <select
//           value={formData.dept}
//           name="dept"
//           id="dept"
//           onChange={onChange}
//           required
//           className={`w-full p-4 outline-none text-lg text-[#8f2c24] bg-white rounded-md border ${
//             invalidCred ? "border-red-500" : "border-[#8f2c24]"
//           }`}
//         >
//           <option value="">-- Select Zone --</option>
//           <option value="505">ALL</option>
//           <option value="101">HO</option>
//           <option value="301">RMC</option>
//           <option value="404">DMC</option>
//           <option value="303">SUDA</option>
//           <option value="202">BIJLI</option>
//           <option value="601">BHILAI</option>
//         </select>

//         {/* Email */}
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={formData.email}
//           onChange={onChange}
//           required
//           autoComplete="off"
//           className={`w-full p-4 outline-none text-lg text-[#8f2c24] bg-white rounded-md border ${
//             invalidCred ? "border-red-500" : "border-[#8f2c24]"
//           }`}
//         />

//         {/* Password */}
//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={formData.password}
//           onChange={onChange}
//           required
//           autoComplete="off"
//           className={`w-full p-4 outline-none text-lg text-[#8f2c24] bg-white rounded-md border ${
//             invalidCred ? "border-red-500" : "border-[#8f2c24]"
//           }`}
//         />

//         {/* Submit */}
//         <button
//           type="submit"
//           disabled={
//             !formData.dept || !formData.password || !formData.email || loading
//           }
//           className="w-full py-4 text-white bg-[#8f2c24] rounded-md cursor-pointer hover:bg-[#d64c42] transition-all text-lg font-medium disabled:bg-[#c7b0ad]"
//         >
//           {loading ? "Logging in..." : "Login"}
//         </button>

//         {invalidCred && (
//           <div className="text-center text-red-600 font-medium text-base">
//             Invalid credentials. Please try again.
//           </div>
//         )}
//       </form>
//     </section>
//   );
// };

// export default Login2;

import React from "react";

export default function Login2() {
  return <div></div>;
}
