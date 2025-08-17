"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

import { ourWorkData } from "@/lib/ourWorkData";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";

gsap.registerPlugin(ScrollTrigger);

const OurWork = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".work-item").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          scale: 0.9,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 70%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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

      gsap.set(".work-card", { autoAlpha: 0, y: 24 });

      ScrollTrigger.batch(".work-card", {
        start: "top 85%",
        onEnter: (batch) => {
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.15,
          });
        },
        onEnterBack: (batch) => {
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.1,
          });
        },
        once: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="our-work" ref={sectionRef} className="w-full">
      <div className="mx-auto max-w-[1200px] px-5">
        <div
          ref={headerRef}
          className="mb-10 flex flex-col items-center xl:mb-20"
        >
          <Badge className="mb-4">Our Work</Badge>
          <h3 className="text-[#101014] text-center text-5xl font-medium mb-4">
            Get Inspired by our work
          </h3>
          <p className="max-w-2xl text-center text-[#3D3D47] text-center text-xl font-normal ">
            See how we&apos;ve transformed homes with our expert craftsmanship
            and attention to detail.
          </p>
        </div>

        <div className="block md:hidden">
          <div ref={carouselRef} className="mx-auto w-full">
            <Carousel className="mx-auto w-full">
              <CarouselContent>
                {ourWorkData.map((ourWork, index) => (
                  <CarouselItem key={index}>
                    <div className="work-item">
                      <Card className="mb-6">
                        <CardContent className="flex flex-col gap-4 p-6 md:flex-row">
                          <div className="relative aspect-[4/3] w-full md:w-1/3">
                            <Image
                              src={ourWork.image}
                              alt={ourWork.title}
                              fill
                              priority
                              className="rounded-lg object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="mb-2 font-semibold">
                              {ourWork.title}
                            </h4>
                            <p className="mb-4">{ourWork.description}</p>
                            <div className="mb-4 flex gap-2">
                              <Badge variant="secondary">
                                {ourWork.category}
                              </Badge>
                              <Badge variant="outline">
                                {ourWork.duration}
                              </Badge>
                            </div>
                            <blockquote className="mb-4 italic text-gray-500">
                              {ourWork.review}
                            </blockquote>
                            <div className="flex items-center">
                              <Image
                                src={ourWork.pfp}
                                alt={ourWork.name}
                                width={40}
                                height={40}
                                className="mr-3 h-8 w-8 rounded-full md:h-10 md:w-10"
                              />
                              <div>
                                <p className="text-sm font-semibold md:text-base">
                                  {ourWork.name}
                                </p>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="grid grid-cols-1 gap-8">
            {ourWorkData.map((ourWork, index) => (
              <div key={index} className="work-card">
                <Card
                  className={
                    index % 2 === 0 ? "bg-slate-100" : "bg-[#101014] text-white"
                  }
                >
                  <CardContent className="flex flex-col items-center gap-8 p-6 md:flex-row">
                    <div className="relative aspect-[648/500] w-full flex-1">
                      <Image
                        src={ourWork.image}
                        alt={ourWork.title}
                        fill
                        priority={index < 2}
                        className="rounded-lg object-cover"
                      />
                    </div>
                    <div className="w-full flex-1">
                      <h4
                        className={
                          index % 2 === 0
                            ? "text-[#101014]text-[2.5rem] not-italic font-medium mb-2"
                            : "text-white text-[2.5rem] not-italic font-medium mb-2"
                        }
                      >
                        {ourWork.title}
                      </h4>
                      <p
                        className={
                          index % 2 === 0
                            ? "text-[#3D3D47] font-manrope text-base font-normal mb-4"
                            : "text-white font-manrope text-base font-normal mb-4"
                        }
                      >
                        {ourWork.description}
                      </p>
                      <div className="mb-4 flex flex-wrap gap-2">
                        <Badge>{ourWork.category}</Badge>
                        <Badge>{ourWork.duration}</Badge>
                      </div>
                      <blockquote
                        className={
                          index % 2 === 0
                            ? "mb-4 text-[#3D3D47] font-manrope text-[1.125rem] font-normal"
                            : "mb-4 text-white font-manrope text-[1.125rem] font-normal"
                        }
                      >
                        {ourWork.review}
                      </blockquote>
                      <div className="flex items-center">
                        <Image
                          src={ourWork.pfp}
                          alt={ourWork.name}
                          width={40}
                          height={40}
                          className="mr-3 h-8 w-8 rounded-full md:h-10 md:w-10"
                        />
                        <div>
                          <p className="text-sm font-semibold md:text-base">
                            {ourWork.name}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurWork;
