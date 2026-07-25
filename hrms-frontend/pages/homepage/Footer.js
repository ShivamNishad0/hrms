import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="relative bg-gray-200 text-black pt-2 rounded-t-3xl">
      <div className="flex flex-wrap text-left lg:text-left">
        <div className="w-full lg:w-6/12 px-4">
          <h4 className="text-3xl fonat-semibold text-blueGray-700">
            Let&apos;s keep in touch!
          </h4>
          <h5 className="text-lg mt-0 mb-2 text-blueGray-600">
            Find us on any of these platforms, we respond 1-2 business days.
          </h5>
          <div className="lg:mb-0 mb-6">
            <button
              className="font-normal h-10 w-10 items-center justify-center align-center rounded-full outline-none focus:outline-none"
              type="button"
            >
              <FaXTwitter size={30} />
            </button>
            <button
              className="tfont-normal h-10 w-10 items-center justify-center align-center rounded-full outline-none focus:outline-none"
              type="button"
            >
              <FaFacebook size={30} color="#0866ff" />
            </button>
            <button
              className="text-pink-400 font-normal h-10 w-10 items-center justify-center align-center rounded-full outline-none focus:outline-none"
              type="button"
            >
              <FaInstagram size={30} />
            </button>
            <button
              className="font-normal h-10 w-10 items-center justify-center align-center rounded-full outline-none focus:outline-none"
              type="button"
            >
              <FaLinkedin size={30} color="#0266c3" />
            </button>
          </div>
        </div>
        <div className="w-full lg:w-6/12 px-4">
          <div className="flex flex-wrap items-top">
            <div className="w-full lg:w-4/12 px-4 pt-4 ml-auto">
              <span className="block uppercase text-blueGray-500 text-sm font-semibold mb-2">
                Useful Links
              </span>
              <ul className="list-unstyled">
                <li>
                  <a
                    className="text-blueGray-600 hover:text-blueGray-800  block text-sm"
                    href="https://www.creative-tim.com/presentation?ref=njs-profile"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    className="text-blueGray-600 hover:text-blueGray-800  block text-sm"
                    href="https://blog.creative-tim.com?ref=njs-profile"
                  >
                    Blog
                  </a>
                </li>
              </ul>
            </div>
            <div className="w-full lg:w-4/12 px-4 pt-4">
              <span className="block uppercase text-blueGray-500 text-sm font-semibold mb-2">
                Other Resources
              </span>
              <ul className="list-unstyled">
                <li>
                  <a
                    className="text-blueGray-600 hover:text-blueGray-800  block text-sm"
                    href="https://creative-tim.com/terms?ref=njs-profile"
                  >
                    Terms &amp; Conditions
                  </a>
                </li>
                <li>
                  <a
                    className="text-blueGray-600 hover:text-blueGray-800  block text-sm"
                    href="https://creative-tim.com/privacy?ref=njs-profile"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    className="text-blueGray-600 hover:text-blueGray-800  block text-sm"
                    href="https://creative-tim.com/contact-us?ref=njs-profile"
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <hr className="my-2 border-gray-300" />
      <div className="flex flex-wrap items-center md:justify-between justify-center">
        <div className="w-full md:w-4/12 px-4 mx-auto text-center">
          <div className="text-sm text-blueGray-500 font-semibold py-1">
            Copyright © <span id="get-current-year">2024</span>
            <a
              href="https://www.creative-tim.com/product/notus-js"
              className="text-blueGray-500 hover:text-gray-800"
              target="_blank"
            >
              Uinfo Technology Pvt. Ltd.
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
