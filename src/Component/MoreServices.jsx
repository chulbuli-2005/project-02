import React from "react";
import service1 from "../assets/service1.png";
import service2 from "../assets/service2.png";
const MoreServices = () => {
  return (
    <div className="max-w-7xl mx-auto py-12">
      <div className="flex justify-center items-center gap-20">
        <div className="">
          <img
            src={service1}
            alt="Servicesimage"
            className="w-[650px] h-[470px] object-cover"
          />
        </div>
        <div className="max-w-xl">
          <h1 className="text-4xl fot-bold leading-relaxed">
            {" "}
            Leading healthcare <br /> providers
          </h1>
          <div className="mt-6 w-12 h-0.5 bg-black"> </div>
          <p className="mt-6 text-[#7D7987] text-lg font-light leading-relaxed w-[450px]">
            Trafalgar provides progressive, and affordable healthcare,
            accessible on mobile and online for everyone. To us, it’s not just
            work. We take pride in the solutions we deliver
          </p>
          <button className="px-10 py-2 mt-6 text-lg font-semibold border-2 border-[rgb(76,149,252)] text-[#458FF6] rounded-full">
            Learn More
          </button>
        </div>
      </div>

      <div className="flex justify-center items-center gap-20">
        <div className="max-w-xl">
          <h1 className="text-4xl fot-bold leading-relaxed">
            {" "}
            Leading healthcare <br /> providers
          </h1>
          <div className="mt-6 w-12 h-0.5 bg-black"> </div>
          <p className="mt-6 text-[#7D7987] text-lg font-light leading-relaxed w-[450px]">
            Our dedicated patient engagement app and web portal allow you to
            access information instantaneously (no tedeous form, long calls, or
            administrative hassle) and securely
          </p>

          <button className="px-10 py-2 mt-6 text-lg font-semibold border-2 border-[rgb(76,149,252)] text-[#458FF6] rounded-full">
            Download!
          </button>
        </div>
        <div className="">
          <img
            src={service2}
            alt="Servicesimage"
            className="w-[650px] 
        object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default MoreServices;
