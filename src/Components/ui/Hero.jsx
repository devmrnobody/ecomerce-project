import React from "react";
import Herobg from '../public/Herobg.png';
import { Link } from "react-router-dom";

function Hero() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [activeNav, setActiveNav] = React.useState("Home");

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap');
          @import url('https://fonts.googleapis.com/css2?family=Urbanist:ital,wght@0,100..900;1,100..900&display=swap');
          *{font-family: "Geist", sans-serif; }
          h1,span{font-family: "Urbanist", sans-serif; }
        `}
      </style>
            <div className="bg-black bg-cover bg-center bg-no-repeat overflow-hidden pb-20" style={{ backgroundImage: `url(${Herobg})` }}>


        <div className="pl-4 md:pl-16 lg:pl-24 xl:pl-32 mt-24 md:mt-36 w-full">
          <div className="flex flex-wrap items-center justify-center gap-3 w-fit">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g
                clip-path="url(#a)"
                stroke="#ffd6a8"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M3.208 7.185A3.333 3.333 0 0 1 7.192 3.21a3.333 3.333 0 0 1 5.616 0 3.333 3.333 0 0 1 3.984 3.983 3.334 3.334 0 0 1 0 5.617 3.333 3.333 0 0 1-3.975 3.983 3.334 3.334 0 0 1-5.625 0 3.333 3.333 0 0 1-3.984-3.975 3.333 3.333 0 0 1 0-5.633" />
                <path d="m7.5 9.999 1.667 1.666L12.5 8.332" />
              </g>
              <defs>
                <clipPath id="a">
                  <path fill="#fff" d="M0 0h20v20H0z" />
                </clipPath>
              </defs>
            </svg>
            <p className="text-sm text-orange-200">
              TRUSTED BY 10K+ CUSTOMERS
            </p>
          </div>

          <h1 className="text-white` font-medium text-5xl md:text-[68px] leading-tight max-w-[590px]` mt-7 bg-linear-to-r from-orange-300 to-orange-600 text-transparent bg-clip-text">
            Where Elegence meet Beauty{" "}
            
          </h1>

          <p className="text-white/90 text-base/6 max-w-[405px]` mt-3">
            Smart mortgage solutions tailored to your goals. Lower rates, faster
            approvals and a better experience from start to finish.{" "}
          </p>

          <div className="flex items-center gap-7 mt-9">
            <Link to="/products">
            <button className="text-sm md:text-base flex items-center gap-3 bg-[#BE945A] hover:bg-[#BE945A]/90 text-white tracking-[-0.02em] px-6 py-3 rounded-lg transition cursor-pointer group">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22 12A10 10 0 1 1 12 2m10 0L12 12m4-10h6v6"
                  stroke="#fff"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              Explore Products
            </button>
            </Link>
          </div>

          <div className="mt-10 md:mt-14 flex flex-col md:flex-row items-start md:items-center gap-7">
            <div className="flex items-center justify-center gap-3.5">
              <div className="size-12 rounded-full bg-[#1D1919] border border-orange-200/20 flex shrink-0 items-center justify-center">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
                    stroke="#be945a"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="m9 12 2 2 4-4"
                    stroke="#be945a"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-white text-sm">Lowest Rates</h3>
                <p className="text-white/90 text-xs">
                  Exelent Quality
                </p>
              </div>
            </div>

            <div className="hidden md:block w-px h-11 bg-zinc-600"></div>

            <div className="flex items-center justify-center gap-3.5">
              <div className="size-12 rounded-full bg-[#1D1919] border border-orange-200/20 flex shrink-0 items-center justify-center">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 13.999a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02a1 1 0 0 0 .94 1.35h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02a1 1 0 0 0-.94-1.35z"
                    stroke="#be945a"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-white text-sm">100% Authentic</h3>
                <p className="text-white/90 text-xs">Get approved in 24h</p>
              </div>
            </div>

            <div className="hidden md:block w-px h-11 bg-zinc-600"></div>

            <div className="flex items-center justify-center gap-3.5">
              <div className="size-12 rounded-full bg-[#1D1919] border border-orange-200/20 flex shrink-0 items-center justify-center">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z"
                    stroke="#be945a"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M21 16v2a4 4 0 0 1-4 4h-5"
                    stroke="#be945a"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-white text-sm">Expert Support</h3>
                <p className="text-white/90 text-xs">Guided at every step</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
