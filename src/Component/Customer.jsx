import React from "react";
import Edward from "../Assets/Edward.png";
const Customer = () => {
  return (
    <div className="bg-linear-to-r  from-[#5A98F2] to-[#67C3F3] rounded-4xl max-w-220 mx-auto h-80 border-2 hover:border-blue-500 mt-10 font-Mulish">
      <div className="flex justify-center font-bold text-4xl mt-8 text-white">
        <h1>What our customer are saying</h1>
      </div>

      <div className="flex justify-center mt-16 h-lh-22px">
        <div className="flex flex-row  border-0 ">
          <img
            src={Edward}
            alt="Edward"
            className="rounded-full  size-32   object-bottom object-fill"
          />
          <div className="mt-8 ml-10 text-white">
            <h1 className="font-bold text-xl">Edward Newgate</h1>
            <h2>Founder Circle</h2>
          </div>
        </div>
        <div className="border-o w-80  h-10 mt-5 ml-40 h-lh-30px text-white">
          <p>
            “Our dedicated patient engagement app and web portal allow you to
            access information instantaneously (no tedeous form, long calls, or
            administrative hassle) and securely”
          </p>
        </div>
      </div>
    </div>
  );
};

export default Customer;
