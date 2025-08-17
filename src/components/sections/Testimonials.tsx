"use client";

import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

import testimonialsData from "@/lib/testimonialData";
import Autoscroll from "embla-carousel-auto-scroll";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const row1Ref = useRef<HTMLDivElement | null>(null);
  const row2Ref = useRef<HTMLDivElement | null>(null);
  const mobileRef = useRef<HTMLDivElement | null>(null);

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

      if (row1Ref.current) {
        gsap.from(row1Ref.current, {
          opacity: 0,
          x: -30,
          duration: 0.5,
          delay: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: row1Ref.current,
            start: "top 90%",
            once: true,
          },
        });
      }
      gsap.utils.toArray<HTMLElement>(".t-item-row1").forEach((el) => {
        const delay = Number(el.dataset.delay || 0);
        gsap.from(el, {
          opacity: 0,
          x: 30,
          duration: 0.3,
          delay,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        });
      });

      if (row2Ref.current) {
        gsap.from(row2Ref.current, {
          opacity: 0,
          x: 30,
          duration: 0.5,
          delay: 0.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: row2Ref.current,
            start: "top 90%",
            once: true,
          },
        });
      }
      gsap.utils.toArray<HTMLElement>(".t-item-row2").forEach((el) => {
        const delay = Number(el.dataset.delay || 0);
        gsap.from(el, {
          opacity: 0,
          x: -30,
          duration: 0.3,
          delay,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        });
      });

      if (mobileRef.current) {
        gsap.from(mobileRef.current, {
          opacity: 0,
          y: 20,
          duration: 0.4,
          delay: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: mobileRef.current,
            start: "top 90%",
            once: true,
          },
        });
      }
      gsap.utils.toArray<HTMLElement>(".t-item-mobile").forEach((el) => {
        const delay = Number(el.dataset.delay || 0);
        gsap.from(el, {
          opacity: 0,
          scale: 0.95,
          duration: 0.3,
          delay,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full">
      <div className="px-5 md:px-0">
        <div ref={headerRef} className="flex flex-col items-center">
          <Badge>Testimonials</Badge>
          <h3 className="text-[#101014] text-center text-5xl font-medium mb-4">
            Hear from our clients
          </h3>
          <p className="text-[#3D3D47] text-center text-xl font-normal">
            Hear from our happy clients about their experience <br /> working
            with Refit and the quality of our craftsmanship
          </p>
        </div>

        <div className="my-20 flex flex-col gap-4">
          <div ref={row1Ref} className="hidden md:block">
            <Carousel
              plugins={[
                Autoscroll({
                  speed: 0.8,
                  startDelay: 1000,
                  direction: "backward",
                  playOnInit: true,
                  stopOnInteraction: false,
                  stopOnMouseEnter: false,
                  stopOnFocusIn: false,
                }),
              ]}
              opts={{ align: "start", loop: true }}
            >
              <CarouselContent>
                {testimonialsData.map((testimonial, index) => (
                  <CarouselItem
                    key={index}
                    className="basis-1/2 sm:basis-1/3 xxl:basis-1/4 xxxl:basis-1/5"
                  >
                    <div className="t-item-row1" data-delay={index * 0.1}>
                      <Card className="mx-auto h-full max-w-sm">
                        <CardHeader>
                          <div className="flex">
                            {[...Array(testimonial.star)].map((_, i) => (
                              <span key={i} className="text-lg text-black">
                                ★
                              </span>
                            ))}
                          </div>
                        </CardHeader>
                        <CardContent className="flex-1">
                          <p className="mb-2 text-[#3D3D47] font-manrope text-base font-normal">
                            {testimonial.testimonial}
                          </p>
                        </CardContent>
                        <CardFooter className="flex items-center gap-4">
                          <Image
                            src={testimonial.pfp}
                            alt={testimonial.name}
                            width={50}
                            height={50}
                            className="rounded-full"
                          />
                          <h4 className="text-[#101014] text-base font-normal">
                            {testimonial.name}
                          </h4>
                        </CardFooter>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

          <div ref={row2Ref} className="hidden md:block">
            <Carousel
              plugins={[
                Autoscroll({
                  speed: 0.8,
                  startDelay: 1500,
                  direction: "forward",
                  playOnInit: true,
                  stopOnInteraction: false,
                  stopOnMouseEnter: false,
                  stopOnFocusIn: false,
                }),
              ]}
              opts={{ align: "start", loop: true }}
            >
              <CarouselContent>
                {testimonialsData.map((testimonial, index) => (
                  <CarouselItem
                    key={index}
                    className="basis-1/2 sm:basis-1/3 xxl:basis-1/4 xxxl:basis-1/5"
                  >
                    <div className="t-item-row2" data-delay={index * 0.1}>
                      <Card className="mx-auto h-full max-w-sm">
                        <CardHeader>
                          <div className="flex">
                            {[...Array(testimonial.star)].map((_, i) => (
                              <span key={i} className="text-lg text-black">
                                ★
                              </span>
                            ))}
                          </div>
                        </CardHeader>
                        <CardContent className="flex-1">
                          <p className="mb-2 text-[#3D3D47] font-manrope text-base font-normal">
                            {testimonial.testimonial}
                          </p>
                        </CardContent>
                        <CardFooter className="flex items-center gap-4">
                          <Image
                            src={testimonial.pfp}
                            alt={testimonial.name}
                            width={50}
                            height={50}
                            className="rounded-full"
                          />
                          <h4 className="text-[#101014] text-base font-normal">
                            {testimonial.name}
                          </h4>
                        </CardFooter>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

          <div ref={mobileRef} className="block md:hidden">
            <Carousel className="w-full" opts={{ align: "start", loop: true }}>
              <CarouselContent>
                {testimonialsData.slice(0, 3).map((testimonial, index) => (
                  <CarouselItem key={index}>
                    <div className="t-item-mobile" data-delay={index * 0.1}>
                      <Card className="mx-auto h-full max-w-sm">
                        <CardHeader>
                          <div className="flex">
                            {[...Array(testimonial.star)].map((_, i) => (
                              <span key={i} className="text-lg text-black">
                                ★
                              </span>
                            ))}
                          </div>
                        </CardHeader>
                        <CardContent className="flex-1">
                          <p className="mb-2 text-[#3D3D47] font-manrope text-base font-normal">
                            {testimonial.testimonial}
                          </p>
                        </CardContent>
                        <CardFooter className="flex items-center gap-4">
                          <Image
                            src={testimonial.pfp}
                            alt={testimonial.name}
                            width={50}
                            height={50}
                            className="rounded-full"
                          />
                          <h4 className="text-[#101014] text-base font-normal">
                            {testimonial.name}
                          </h4>
                        </CardFooter>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
