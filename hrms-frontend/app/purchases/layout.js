"use client";
import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import PropTypes from "prop-types";
import { TbReportSearch } from "react-icons/tb";
import { HiUserGroup } from "react-icons/hi";
import { SiAwsorganizations } from "react-icons/si";
import { FaRegCalendarAlt } from "react-icons/fa";
import { LuLayoutDashboard } from "react-icons/lu";
import { MdBusiness } from "react-icons/md";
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
import LeaveIcon from "@/utils/LeaveIcon";
import { getBackgroundColor } from "@/utils/getBackgroundColor";
import ThemeContext from "@/context/ThemeContext";
import { handleLogout } from "@/utils/api";
import { IoHome, IoLogOutOutline } from "react-icons/io5";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

const Navigation = ({ pathName }) => {
  const [expandedItems, setExpandedItems] = useState({});
  const { setThemeColor } = useContext(ThemeContext);

  useEffect(() => {
    const expandedDropdowns = {};
    menuItems.forEach((item, i) => {
      // Automatically expand if the current path is a dropdown item
      if (
        item.drpDown?.some(([subHref]) =>
          pathName.startsWith(`/purchases/master/${subHref}`)
        )
      ) {
        expandedDropdowns[i] = true;
      }
    });
    setExpandedItems(expandedDropdowns);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathName]);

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
      href: "/order-management",
      icon: <HiUserGroup size={20} />,
      label: "Order Management",
    },
    {
      href: "/inventory-management",
      icon: <FaRegCalendarAlt size={20} />,
      label: "Inventory Management",
    },
    {
      href: "/requisitions",
      icon: <LeaveIcon size={20} />,
      label: "Requisition",
    },
    {
      href: "/approval",
      icon: <SiAwsorganizations size={20} />,
      label: "Approvals",
    },
    {
      href: "/invoices",
      icon: <MdBusiness size={20} />,
      label: "Invoice",
    },
    {
      href: "/report",
      icon: <TbReportSearch size={20} />,
      label: "Report",
    },
    {
      href: "/master",
      icon: <TbReportSearch size={20} />,
      label: "Master",
      drpDown: [
        ["vendors", "Vendors"],
        ["gst", "GST"],
        ["product-companies", "Product Companies"],
        ["packaging", "Packaging"],
        ["products", "Products"],
      ],
    },
  ];

  return (
    <nav className="space-y-1">
      {menuItems.map((item, i) => {
        const fullPath = item.drpDown ? "#" : "/purchases" + item.href;

        // Check if the current path matches the main link or any dropdown item
        const isActive =
          pathName === fullPath ||
          item.drpDown?.some(([subHref]) =>
            pathName.startsWith(`/purchases/master/${subHref}`)
          );

        const isDashboardActive =
          item.href === "/" && (pathName === "/purchases" || pathName === "/");

        return (
          <div
            key={i}
            className="space-y-1 text-[#8896af] text-[0.85rem] font-semibold"
          >
            {(item.role
              ? user?.roles?.find((ele) => ele.name === item.role)
              : true) && (
              <Link
                href={fullPath}
                className={`flex px-4 py-1 rounded-md hover:bg-[#f1dabe] items-center uppercase space-x-2 cursor-pointer ${
                  isDashboardActive || isActive
                    ? "bg-gradient-to-r from-[#9C0E5C] to-[#0077A3] text-white"
                    : ""
                }`}
                onClick={() => item.drpDown && toggleDropdown(i)}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            )}
            {item.drpDown && expandedItems[i] && (
              <div className="ml-4">
                {item.drpDown.map(([subHref, label], j) => {
                  const dropdownFullPath = `/purchases/master/${subHref}`;
                  const isDropdownActive = pathName === dropdownFullPath;

                  return (
                    <Link
                      key={j}
                      href={dropdownFullPath}
                      className={`flex px-4 py-1 rounded-md hover:bg-[#f1dabe] items-center uppercase space-x-2 cursor-pointer ${
                        isDropdownActive
                          ? "bg-gradient-to-r from-[#9c0e5c4a] to-[#0077a34a] text-white"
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

  return (
    <div className="flex flex-col h-screen">
      <div className="flex flex-1 overflow-hidden bg-[#79e2ec45]">
        <aside
          style={{ boxShadow: "0 25px 35px #0000002e" }}
          className="absolute bg-white text-white w-40 lg:w-64 py-4 space-y-6 scrollbar-hide overflow-y-auto rounded-r-[35px] shadow-black z-10 h-full"
        >
          <div className="flex relative w-full p-4 justify-center">
            <Avatar
              src={""}
              alt="SPS Logo"
              className="max-w-40 max-h-40 min-h-20 min-w-20"
            />
          </div>
          <Navigation pathName={pathName} />
        </aside>
        <div className="flex flex-col w-full overflow-hidden">
          <nav className="w-full p-2 flex justify-between items-center bg-gradient-to-r from-[#9C0E5C] to-[#0077A3] lg:pl-64 pl-40">
            <p className="capitalize rounded-md text-base md:text-lg ml-4 text-white">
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
                      <IoHome /> Home
                    </Link>
                  </DropdownItem>
                )}
              </DropdownMenu>
            </Dropdown>
          </nav>
          <main className="flex-grow scrollbar-hide overflow-y-auto pt-0 bg-blue-50 lg:pl-64 pl-40">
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
