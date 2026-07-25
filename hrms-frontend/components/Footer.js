import React from "react";
import { FaTwitter } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-zinc-800 text-white py-6">
      <div className="mx-5 flex flex-col md:flex-row justify-between items-center">
        <div className="text-center md:text-left mb-4 md:mb-0">
          <h5 className="text-lg font-bold">
            Sri Publication & Stationers Pvt Ltd
          </h5>
          <p className="text-sm">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
        <div className="flex flex-col md:flex-row justify-center mb-4 md:mb-0">
          <a href="/privacy-policy" className="text-sm mx-2 hover:underline">
            Privacy Policy
          </a>
          <a href="/terms-of-service" className="text-sm mx-2 hover:underline">
            Terms of Service
          </a>
          <a href="/contact" className="text-sm mx-2 hover:underline">
            Contact Us
          </a>
        </div>
        <div className="flex justify-center gap-3">
          <FaTwitter size={25} />
          <FaFacebook size={25} />
          <FaInstagram size={25} />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
