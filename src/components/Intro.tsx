import React from "react";
import { Badge } from "./ui/badge";

const Intro = () => {
  return (
    <div className="flex min-w-[18.125rem] max-w-[90rem] px-20 py-30 justify-center items-start content-start gap-20 flex-wrap">
      <div className="flex min-w-[23.4375rem] flex-col items-start gap-1 flex-[1_0_0]">
        <Badge className=" rounded-3xl bg-[#28282C] px-3 py-2 text-white font-manrope text-base font-semibold leading-[0.875rem]">
          About us
        </Badge>
        <h3 className="text-[#101014] font-manrope text-[3rem] font-medium leading-[3.4375rem] tracking-[-0.05rem]">
          Home <br />
          Improvement <br />
          Specialists
        </h3>
      </div>
      <p className="flex-[1_0_0] text-[#3D3D47] font-manrope text-[1.25rem] leading-[2.125rem] tracking-[-0.01875rem]">
        Welcome to LifetimeArt , your trusted home improvement experts,
        dedicated to transforming homes with precision and care. With years of
        experience in building kitchens, bathrooms, garages, and more, we take
        pride in delivering top-quality craftsmanship and a seamless customer
        experience. Our mission is to bring your vision to life while ensuring
        clear communication and expert guidance at every step. Let’s create a
        home you’ll love!
      </p>
    </div>
  );
};

export default Intro;
