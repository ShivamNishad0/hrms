"use client";
import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import PropTypes from "prop-types";
import { TbReportSearch } from "react-icons/tb";
import { GiWallet } from "react-icons/gi";
import {
  MdAccountBalance,
  MdAssignmentAdd,
  MdGroupRemove,
} from "react-icons/md";
import { LuLayoutDashboard } from "react-icons/lu";
import { MdBusiness } from "react-icons/md";
import { HiUserGroup } from "react-icons/hi";
import { SiAwsorganizations } from "react-icons/si";
import { Toaster } from "react-hot-toast";
import {
  Avatar,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@nextui-org/react";
import { usePathname, useRouter } from "next/navigation";
import { deleteCookie, getCookie, setCookie } from "@/utils/cookieUtils";
import { FaRegCalendarAlt, FaUserTie } from "react-icons/fa";
import LeaveIcon from "@/utils/LeaveIcon";
import { getBackgroundColor } from "@/utils/getBackgroundColor";
import ThemeContext from "@/context/ThemeContext";
import { handleLogout } from "@/utils/api";
import { PiMapPinAreaBold } from "react-icons/pi";
import { IoHome, IoLogOutOutline, IoMenu } from "react-icons/io5";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

const Navigation = ({ pathName }) => {
  const [expandedItems, setExpandedItems] = useState({});
  const { setThemeColor } = useContext(ThemeContext);

  useEffect(() => {
    (async () => {
      const zoneCookie = await getCookie("zone");
      if (zoneCookie !== 202) {
        deleteCookie("zone");
        setCookie("zone", 202);
      }
      setThemeColor(getBackgroundColor(202));
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleDropdown = (index) => {
    setExpandedItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const menuItems = [
    {
      href: "/",
      icon: <LuLayoutDashboard size={20} />,
      label: "Dashboard",
    },
    {
      href: "/pim",
      icon: <HiUserGroup size={20} />,
      label: "PIM",
    },
    {
      href: "/attendance",
      icon: <FaRegCalendarAlt size={20} />,
      label: "Attendance",
    },
    {
      href: "/leave",
      icon: <LeaveIcon size={20} />,
      label: "Leave",
    },
    {
      href: "#",
      icon: <SiAwsorganizations size={20} />,
      label: "Company Profile",
    },
    {
      href: "/area",
      icon: <PiMapPinAreaBold size={20} />,
      label: "Area",
    },
    {
      href: "/department",
      icon: <MdBusiness size={20} />,
      label: "Department",
    },
    {
      href: "/designation",
      icon: <FaUserTie size={20} />,
      label: "Designation",
    },
    {
      href: "/assets",
      icon: <MdAssignmentAdd size={20} />,
      label: "Assets",
    },
    {
      href: "/salary",
      icon: <GiWallet size={20} />,
      label: "Salary",
    },
    {
      href: "#",
      icon: <MdAccountBalance size={20} />,
      label: "Account",
    },
    {
      href: "#",
      icon: <TbReportSearch size={20} />,
      label: "Report",
      drpDown: {
        individual: "/individual",
        postwise: "/postwise",
        "monthly-deductions": "/monthly-deductions",
      },
    },
    {
      href: "/summary-report",
      icon: <TbReportSearch size={20} />,
      label: "Summary Report",
    },
    {
      href: "/former-employees",
      icon: <MdGroupRemove size={20} />,
      label: "Former Employees",
    },
  ];

  return (
    <nav className="space-y-1">
      {menuItems.map((item, i) => {
        // Construct full URL for the menu item
        const fullPath = "/bijli" + item.href;
        // Determine if the current item should be active
        const isActive =
          pathName === fullPath ||
          (pathName.startsWith(fullPath) && item.href !== "/");
        // Special case for Dashboard
        const isDashboardActive = item.href === "/" && pathName === "/bijli";

        return (
          <div
            key={i}
            className="space-y-1 text-[#8896af] text-[0.85rem] font-semibold"
          >
            {(item.role
              ? user?.roles?.find((ele) => ele.name === item.role)
              : true) && (
              <>
                {item.drpDown ? (
                  <div
                    className="flex px-4 py-1 rounded-md hover:text-[#c94ddd] hover:bg-[#c94ddd33] items-center uppercase space-x-2 cursor-pointer"
                    onClick={() => toggleDropdown(i)}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                ) : (
                  <Link
                    href={fullPath}
                    className={`flex px-4 py-1 rounded-md hover:text-[#c94ddd] hover:bg-[#c94ddd33] items-center uppercase space-x-2 cursor-pointer ${
                      isDashboardActive || isActive
                        ? "bg-gradient-to-r from-[#556fa8ac] to-[#c94ddd] text-white"
                        : ""
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                )}
              </>
            )}
            {item.drpDown && expandedItems[i] && (
              <div className="ml-4">
                {Object.entries(item.drpDown).map(([label, href], j) => {
                  const dropdownFullPath = "/bijli/report" + href;
                  const isDropdownActive = pathName === dropdownFullPath;
                  return (
                    <Link
                      key={j}
                      href={dropdownFullPath}
                      className={`flex px-4 py-1 rounded-md hover:bg-[#c94ddd33] items-center uppercase space-x-2 cursor-pointer ${
                        isDropdownActive
                          ? "bg-gradient-to-r from-[#556fa8ac] to-[#c94ddd] text-white"
                          : ""
                      }`}
                    >
                      <span>{label}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
};

const Layout = ({ children }) => {
  const pathName = usePathname();
  const router = useRouter();
  const [user, setUser] = useState("");
  const [isCollapsed, setIsCollapsed] = useState(false); // State to manage aside collapse

  useEffect(() => {
    (async () => {
      const userCookie = await getCookie("user");
      setUser((userCookie && JSON.parse(userCookie)) || "");
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function formatPathName(pathName) {
    const parts = pathName.split("/");
    const lastPart = parts.pop() || parts.pop(); // Handle trailing slash case
    return lastPart.replace(/-/g, " ");
  }
  const formattedPathName = formatPathName(pathName);

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className="flex flex-col h-screen">
      {/* [#556fa844] */}
      <div className="flex flex-1 overflow-hidden bg-[#79e2ec45]">
        {/* <div className="flex flex-1 overflow-hidden bg-gradient-to-r from-[#cfd3de] to-[#f6f5fb]"> */}
        <aside
          style={{ boxShadow: "0 25px 35px #0000002e" }}
          className={`absolute bg-white text-white w-1/5 xl:w-64 py-4 space-y-6 scrollbar-hide overflow-y-auto rounded-r-[35px] shadow-black z-10 h-full transition-all duration-300 ${
            isCollapsed ? "-translate-x-full xl:translate-x-0 xl:w-16" : ""
          }`}
        >
          {/* Hamburger Menu Button */}
          <button
            onClick={toggleCollapse}
            className="absolute top-4 left-4 z-20 text-black xl:hidden"
          >
            <IoMenu size={24} />
          </button>
          <div className="flex relative w-full p-4 justify-center">
            <Avatar
              src={""}
              alt="SPS Logo"
              className="max-w-40 max-h-40 min-h-20 min-w-20"
            />
          </div>
          <Navigation pathName={pathName} isCollapsed={isCollapsed} />
          {/* Pass isCollapsed to Navigation */}
        </aside>
        <div className="flex flex-col w-full overflow-hidden items-end">
          <nav className="w-full p-2 flex justify-between items-center bg-gradient-to-r from-[#556fa8ac] to-[#c94ddd]">
            <button // Added hamburger menu for small screens
              onClick={toggleCollapse}
              className="text-white mr-4 xl:hidden"
            >
              <IoMenu size={24} />
            </button>
            <div
              className={`flex items-center ${
                isCollapsed
                  ? "justify-center w-full"
                  : "justify-between xl:pl-64 w-full max-xl:w-4/5"
              }`}
            >
              <p
                className={`capitalize rounded-md text-base md:text-lg text-white ${
                  isCollapsed ? "flex-1 text-center ml-0" : "ml-4"
                }`}
              >
                {formattedPathName}
              </p>
              <Dropdown>
                <DropdownTrigger>
                  <div className="flex items-center gap-2 cursor-pointer bg-[#ffffff26] p-1 pr-4 rounded-l-full rounded-r-full text-white">
                    <Avatar
                      radius="full"
                      isBordered
                      showFallback
                      src={
                        user?.userImg
                          ? `${baseUrl}/api/v1/spsm/view/${user.userImg}`
                          : ""
                      }
                    />
                    {user.name}
                  </div>
                </DropdownTrigger>
                <DropdownMenu aria-label="Static Actions">
                  <DropdownItem
                    key="delete"
                    className="text-danger text-xs"
                    color="danger"
                    onClick={() => handleLogout(router)}
                  >
                    <div className="flex items-center gap-3">
                      <IoLogOutOutline />
                      Logout
                    </div>
                  </DropdownItem>
                  {user?.zoneId?.toString() === "505" && (
                    <DropdownItem
                      key="dashboard"
                      className="text-danger text-xs"
                      color="danger"
                    >
                      <Link
                        className="flex items-center gap-3"
                        href={"/dashboard"}
                      >
                        <IoHome />
                        Home
                      </Link>
                    </DropdownItem>
                  )}
                </DropdownMenu>
              </Dropdown>
            </div>
          </nav>
          <main
            className={`flex-grow scrollbar-hide overflow-y-auto pt-0 bg-blue-50 ${
              isCollapsed ? "w-full" : "xl:pl-64 w-full max-xl:w-4/5"
            }`}
          >
            {children}
            <Toaster />
          </main>
        </div>
      </div>
    </div>
  );
};

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Layout;
