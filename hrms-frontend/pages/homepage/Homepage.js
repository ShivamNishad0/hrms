"use client";
import React from "react";
import HomeNavbar from "./Navbar";
import { Image } from "@nextui-org/react";
import { Lora } from "next/font/google";
import TravelBookingIcon from "./1";
import Wave from "./wave";
import Footer from "./Footer";

const lora = Lora({
  subsets: ["latin"],
  weights: [400, 500, 700],
});

export default function Homepage() {
  return (
    <div className={`relative scrollbar-hide ${lora.className}`}>
      <HomeNavbar />
      <div className="relative flex bg-center h-min scrollbar-hide">
        <div className="absolute flex bg-gradient-to-r from-[#d53369] to-[#daae51] w-full h-2/3"></div>
        <div className="top-2/3 absolute w-full">
          <div className="relative -mt-12 lg:-mt-[185px]">
            <Wave />
          </div>
        </div>
        <div className="z-50 flex flex-col items-center mt-10 w-1/2">
          <h1 className="font-bold text-5xl text-white">
            IT-Enabled Services Provider
          </h1>
          <p className="drop-shadow-lg mt-4 text-white text-xl">
            Empowering Progress with Excellence in Manforce and IT-Enabled
            Services
          </p>
        </div>
        <div className="w-1/2">
          <Image
            src="hero.png"
            alt="hero"
            width={600}
            height={400}
            style={{ objectFit: "cover" }}
            loading="eager"
          />
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 p-6 text-center">
        <div className="flex justify-start w-5xl" style={{ width: "1024px" }}>
          <div className="flex gap-4 max-w-4xl">
            <div className="w-1/2">
              <h2 className="mb-4 font-bold text-3xl">Who We Are</h2>
              <p className="text-justify">
                At Shree Publications & Stationary Pvt. Ltd., we specialize in
                delivering top-notch manpower and IT-enabled solutions tailored
                to meet the needs of diverse sectors. With a proven track
                record, we are proud to contribute to the development and
                efficiency of municipal services, particularly in the area of
                waste and wastewater management.
              </p>
            </div>
            <div className="w-1/2">
              <TravelBookingIcon />
            </div>
          </div>
        </div>

        <div
          className="flex justify-end mt-8 w-5xl"
          style={{ width: "1024px" }}
        >
          <div className="flex gap-4 max-w-4xl">
            <div className="w-1/4">
              <Image
                src="ourServices.png"
                alt="Our Services"
                width={300}
                height={200}
                style={{ objectFit: "cover" }}
                loading="lazy"
              />
            </div>
            <div className="w-3/4 text-justify">
              <h2 className="mb-4 font-bold text-3xl">Our Services</h2>
              <h3 className="font-semibold">1. Manpower Solutions</h3>
              <p>
                We provide highly skilled and dedicated manpower to support
                various municipal and industrial projects. Our workforce is
                equipped to handle the demanding tasks required in maintaining
                public infrastructure, ensuring that operations run smoothly and
                efficiently.
              </p>
              <h3 className="mt-4 font-semibold">2. IT-Enabled Services</h3>
              <p>
                Harnessing the power of technology, we offer innovative IT
                solutions that enhance operational efficiency, data management,
                and process automation. Our IT services are designed to
                streamline municipal operations, making them more transparent,
                effective, and citizen-friendly.
              </p>
            </div>
          </div>
        </div>

        <div
          className="flex justify-start mt-8 w-5xl"
          style={{ width: "1024px" }}
        >
          <div className="flex gap-4 max-w-4xl">
            <div className="w-3/4 text-justify">
              <h2 className="mb-4 font-bold text-3xl">Current Projects</h2>
              <p>
                Ranchi Municipal Corporation – Waste and Wastewater Management
              </p>
              <p>
                We are currently collaborating with the Ranchi Municipal
                Corporation to manage and improve waste and wastewater systems.
                Our role includes deploying skilled manpower and utilizing
                advanced IT systems to ensure effective waste management,
                contributing to a cleaner and healthier environment for the
                city.
              </p>
            </div>
            <div className="w-1/4">
              <Image
                src="projects.png"
                alt="Our Projects"
                width={300}
                height={200}
                style={{ objectFit: "cover" }}
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div
          className="flex justify-end mt-8 w-5xl"
          style={{ width: "1024px" }}
        >
          <div className="flex gap-4 max-w-4xl">
            <div className="w-1/3">
              <Image
                src="chooseUs.png"
                alt="Why Choose Us"
                width={300}
                height={200}
                style={{ objectFit: "cover" }}
                loading="lazy"
              />
            </div>
            <div className="w-2/3 text-justify">
              <h2 className="mb-4 font-bold text-3xl">Why Choose Us?</h2>
              <ul className="list-disc list-inside">
                <li>
                  Experienced Professionals: Our team consists of seasoned
                  experts who bring years of experience to the table, ensuring
                  high-quality service delivery.
                </li>
                <li>
                  Cutting-Edge Technology: We leverage the latest IT innovations
                  to provide solutions that are not only efficient but also
                  scalable and future-proof.
                </li>
                <li>
                  Commitment to Quality: We are dedicated to maintaining the
                  highest standards of quality in everything we do, from
                  manpower deployment to IT services.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
