import React from "react";
import headerImg from "../../assets/placeholder.png";
import taglineImg from "../../assets/tagg.gif";

const Body: React.FC = () => {
  return (
    <div className="relative w-full flex flex-col md:flex-row items-center justify-center mt-40 px-6 md:px-16 space-y-10 md:space-y-0 md:space-x-16">
      
      {/* Left: IMAGE */}
      <div className="w-full md:w-1/2 flex justify-center">
        <img
          src={headerImg}
          alt="Chaotic creative animation"
          className="w-full h-auto rounded-lg shadow-lg"
        />
      </div>

      {/* Right: TAGLINE */}
      <div className="w-full md:w-1/2 flex justify-center md:justify-start">
        <img
          src={taglineImg}
          alt="Tagline: Turning creative chaos into finished projects"
          className="w-full h-auto max-w-md"
        />
      </div>
    </div>
  );
};

export default Body;