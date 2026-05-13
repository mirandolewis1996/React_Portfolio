import { ArrowUpRight } from "lucide-react";
import cv from "../assets/cv/Mirando_Lewis_Dev.pdf"

export default function RotatingArrowButton() {
  return (
    <div className="flex items-center justify-center posfix">
      <div className="relative w-44 h-44 flex items-center justify-center">

        {/* Rotating Text */}
        <div className="absolute inset-0 animate-spin-slow">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <defs>
              <path
                id="circlePath"
                d="
                 M 100,100
    m -55,0
    a 55,55 0 1,1 110,0
    a 55,55 0 1,1 -110,0
                "
              />
            </defs>

            <text fill="white" fontSize="14" letterSpacing="4">
              <textPath href="#circlePath" startOffset="0%">
                • DOWNLOAD CV • DOWNLOAD CV
              </textPath>
            </text>
          </svg>
        </div>

        {/* Center Button */}
        <a href={cv} target="__blank" download="Mirando_Lewis_CV.pdf">
        <button className="w-16 h-16 arrow-btn rounded-full bg-white flex items-center justify-center hover:scale-110 transition duration-300 shadow-2xl rot">
          <ArrowUpRight className="text-black w-8 h-8" />
        </button>
        </a>
      </div>
    </div>
  );
}