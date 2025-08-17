"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { servicesData } from "@/lib/servicesData";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const [activeValue, setActiveValue] = useState("item-1");

  const activeService =
    servicesData.find((service) => service.id === activeValue) ||
    servicesData[0];

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const descRefs = useRef<Record<string, HTMLParagraphElement | null>>({});

  const setDescRef = (key: string) => (el: HTMLParagraphElement | null) => {
    descRefs.current[key] = el;
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.from(headerRef.current, {
          opacity: 0,
          y: 20,
          duration: 0.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 80%",
            once: true,
          },
        });
      }

      if (imageWrapRef.current) {
        gsap.from(imageWrapRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: "top 85%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!imageWrapRef.current) return;
    const ctx = gsap.context(() => {
      const target =
        imageWrapRef.current?.querySelector<HTMLElement>(".service-image");
      if (!target) return;
      gsap.fromTo(
        target,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" }
      );
    }, imageWrapRef);

    return () => ctx.revert();
  }, [activeValue]);

  useEffect(() => {
    const p = descRefs.current[activeValue];
    if (!p) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        p,
        { opacity: 0, x: 15 },
        { opacity: 1, x: 0, duration: 0.3, ease: "power2.out", delay: 0.1 }
      );
    }, p);
    return () => ctx.revert();
  }, [activeValue]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="w-full bg-[#FAFAFA] py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5">
        <div ref={headerRef} className="mb-20 flex flex-col items-center">
          <Badge>Services</Badge>
          <h3 className="text-[#101014] text-center text-5xl font-medium mb-4">
            What we do
          </h3>
          <p className="max-w-2xl text-center text-[#3D3D47] text-center text-xl font-normal ">
            Find out which one of our services fit the needs of your projects
          </p>
        </div>

        <div className="min-h-[70vh] flex flex-col items-center justify-between gap-20 md:flex-row">
          <div
            ref={imageWrapRef}
            className="relative aspect-[600/685] w-full flex-1"
          >
            <div key={activeService.id} className="absolute inset-0">
              <Image
                src={activeService.image}
                alt={activeService.title}
                fill
                priority
                className="service-image rounded-lg object-cover"
              />
            </div>
          </div>

          <div className="w-full flex-1">
            <Accordion
              className="w-full border-b border-gray-200"
              type="single"
              collapsible
              defaultValue="item-1"
              value={activeValue}
              onValueChange={(value) => setActiveValue(value || "item-1")}
            >
              {servicesData.map((service) => (
                <AccordionItem
                  key={service.id}
                  value={service.id}
                  className="border-b border-gray-200"
                >
                  <AccordionTrigger className="transition-colors duration-200 hover:text-gray-600">
                    <div className="flex items-center gap-3">
                      <Image
                        src={service.svg}
                        alt={`${service.title} icon`}
                        width={24}
                        height={24}
                        className="h-6 w-6"
                      />
                      <h4 className="text-[#101014] text-xl font-medium">
                        {service.title}
                      </h4>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p
                      ref={setDescRef(service.id)}
                      className="text-[#3D3D47] text-base font-normal"
                    >
                      {service.content}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
