import {
  Avatar,
  Button,
  Divider,
  Link,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
} from "@nextui-org/react";
import React from "react";

export default function HomeNavbar() {
  return (
    <Navbar className="py-2 bg-[#c5d9f459]" isBlurred={false}>
      <NavbarBrand>
        <Avatar
          src="/spslogo.jpeg"
          alt="Ontrack Logo"
          className="h-16 w-fit text-xl font-bold"
        />
      </NavbarBrand>
      <NavbarContent className="flex h-8 gap-4" justify="end">
        <NavbarItem>
          <Link color="foreground" href="#">
            Services
          </Link>
        </NavbarItem>
        <Divider orientation="vertical" />
        <NavbarItem>
          <Link color="foreground" href="#">
            Contact us
          </Link>
        </NavbarItem>
        <Divider orientation="vertical" />
        <NavbarItem className="hidden lg:flex">
          <Button
            className="h-8 rounded-full"
            as={Link}
            color="primary"
            href="/login"
            variant="solid"
          >
            Login
          </Button>
        </NavbarItem>
        {/* <NavbarItem>
              <Button as={Link} color="primary" href="/auth" variant="flat">
                Sign Up
              </Button>
            </NavbarItem> */}
      </NavbarContent>
    </Navbar>
  );
}
