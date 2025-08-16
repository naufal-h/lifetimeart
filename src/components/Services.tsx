import React from "react";
import { ServicesAccordion } from "./ui/custom/services-accordion";

const items = [
  {
    svg: "/kitchen.svg",
    title: "Kitchen",
    content: `At LifetimeArt, we design and build stunning kitchens tailored to your style and needs. Whether you're after a sleek modern space or a classic, timeless look, our expert team delivers high-quality craftsmanship, functionality, and attention to detail to create the heart of your home.`,
  },
  {
    svg: "/loft-conversion.svg",
    title: "Loft Conversion",
    content:
      "Transform unused loft space into a beautiful, practical part of your home. From cozy bedrooms to bright home offices, we handle everything from structural adjustments to finishing touches, ensuring your new space is safe, stylish, and seamlessly integrated with your existing home.",
  },
  {
    svg: "/bathroom.svg",
    title: "Bathroom",
    content:
      "We create bathrooms that balance relaxation and practicality, with designs ranging from spa-inspired retreats to minimalist, functional spaces. Our team sources high-quality fixtures and finishes, ensuring durability, elegance, and comfort for years to come.",
  },
  {
    svg: "/extension.svg",
    title: "Extension",
    content:
      "Expand your living space without compromising on style. Whether it’s a kitchen extension, a new family room, or an entire additional floor, we work closely with you to design and build an extension that complements your home and adds value.",
  },
  {
    svg: "/restoration.svg",
    title: "Restoration",
    content:
      "Preserve the charm of your property while upgrading it for modern living. Our restoration work combines traditional craftsmanship with modern techniques to breathe new life into historic or worn-down spaces.",
  },
  {
    svg: "/external-work.svg",
    title: "External Work",
    content:
      "Enhance the beauty and functionality of your outdoor areas. From garden landscaping to patios, pathways, and exterior lighting, we create inviting spaces that connect your home to nature.",
  },
];

const Services = () => {
  return (
    <div className="flex flex-col items-center  bg-[#FAFAFA] px-20 py-30 gap-24">
      <div className="flex min-w-[90rem] max-w-[90rem] flex-col items-center gap-4">
        <div className="flex flex-col items-center px-[11.625rem] gap-2">
          <div className="flex items-center gap-[0.375rem] rounded-3xl bg-[#28282C] px-3 py-2">
            <p className="text-white font-manrope text-base not-italic font-semibold leading-[0.875rem]">
              Services
            </p>
          </div>
          <h3 className="text-[#101014] text-center font-manrope text-[3rem] not-italic font-medium leading-[3.6rem] tracking-[-0.05rem]">
            What we do
          </h3>
        </div>
        <p className="text-[#3D3D47] text-center font-manrope text-xl not-italic font-normal leading-[2.125rem] tracking-[-0.01875rem]">
          Find out which one of our services fit the needs of your project
        </p>
      </div>
      <div className="flex max-w-[90rem] items-center content-center gap-20 flex-wrap">
        <div
          className="h-[48.56888rem] min-w-[18.125rem] min-h-[20.71319rem] flex-[1_0_0] aspect-[7/8] rounded-xl 
            bg-[url('/service.jpg')] bg-no-repeat bg-cover bg-[0px_-37.404px] bg-[length:100%_109.627%]"
        ></div>

        <ServicesAccordion items={items} />
      </div>
    </div>
  );
};

export default Services;
