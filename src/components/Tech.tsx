
import React from "react";

import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";

const Tech = () => {
  return (
    <div className='flex flex-row flex-wrap justify-center gap-10'>
      {technologies.map((technology) => (
        <div className='w-28 h-28' key={technology.name}>
          <div className="w-full h-full rounded-full bg-white flex justify-center items-center p-2 cursor-pointer hover:scale-110 transition-transform">
             <span className="text-black font-bold text-center">{technology.name}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SectionWrapper(Tech, "");
