// *********************
// Role of the component: Classical hero component on home page
// Name of the component: Hero.tsx
// Developer: Shovan Shiwakoti
// Version: 1.0
// Component call: <Hero />
// Input parameters: no input parameters
// Output: Classical hero component with two columns on desktop and one column on smaller devices
// *********************

import Image from "next/image";
import Link from "next/link";
import React from "react";

const Hero = () => {
  return (
    <div className="h-[700px] w-full bg-green-700 max-lg:h-[900px] max-md:h-[750px]">
      <div className="grid grid-cols-3 items-center justify-items-center px-10 gap-x-10 max-w-screen-2xl mx-auto h-full max-lg:grid-cols-1 max-lg:py-10 max-lg:gap-y-10">
        <div className="flex flex-col gap-y-5 max-lg:order-last col-span-2">
          <h1 className="text-6xl text-white font-bold mb-3 max-xl:text-5xl max-md:text-4xl max-sm:text-3xl">
            THE COMPLETE MARKETPLACE FOR ALL YOUR ELECTRONIC REQUIREMENTS
          </h1>
          <p className="text-white max-sm:text-sm">
            Welcome to KinMEL an ultimate destination for any time of electronic item you need.
            An Execlusive E-Market for the highest quality electronic product.
          </p>
          <div className="flex gap-x-1 max-lg:flex-col max-lg:gap-y-1">
            <Link href="/shop" className="bg-white text-green-600 font-bold px-12 py-3 max-lg:text-xl max-sm:text-lg hover:bg-gray-100">
              BUY NOW
            </Link>
            <Link href="/#" className="bg-white text-green-600 font-bold px-12 py-3 max-lg:text-xl max-sm:text-lg hover:bg-gray-100">
              LEARN MORE
            </Link>
          </div>
        </div>
        <Image
          src="/headphone for banner.webp"
          width={2000}
          height={2000}
          alt="headphone earbud"
          className="max-md:w-[500px] max-md:h-[500px] max-sm:h-[250px] max-sm:w-[250px] w-auto h-auto"
        />
      </div>
    </div>
  );
};

export default Hero;
