"use client";

import { Badge } from "@/components/ui/badge";
import Image from "next/image";

import { imageLoop, stats } from "@/lib/aboutData";
import Autoscroll from "embla-carousel-auto-scroll";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const leftRef = useRef<HTMLDivElement | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);
  const carouselWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (leftRef.current) {
        gsap.from(leftRef.current, {
          opacity: 0,
          y: 20,
          duration: 0.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: leftRef.current,
            start: "top 80%",
            once: true,
          },
        });
      }

      if (rightRef.current) {
        gsap.from(rightRef.current, {
          opacity: 0,
          x: 30,
          duration: 0.4,
          delay: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: rightRef.current,
            start: "top 80%",
            once: true,
          },
        });
      }

      if (carouselWrapRef.current) {
        gsap.from(carouselWrapRef.current, {
          opacity: 0,
          duration: 0.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: carouselWrapRef.current,
            start: "top 90%",
            once: true,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>(".about-carousel-item").forEach((el) => {
        const delay = Number(el.dataset.delay || 0);
        gsap.from(el, {
          opacity: 0,
          x: -20,
          duration: 0.3,
          delay,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".about-stat").forEach((el) => {
        const delay = Number(el.dataset.delay || 0);
        gsap.from(el, {
          opacity: 0,
          y: 30,
          duration: 0.4,
          delay,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about-us" ref={sectionRef} className="w-full">
      <div className="px-5 md:px-0">
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="mb-10 flex flex-col items-center justify-between gap-5 md:flex-row md:gap-10">
            <div ref={leftRef} className="flex-1">
              <Badge>About Us</Badge>
              <h2 className="text-3xl lg:text-5xl tracking-tight">
                Home <br /> Improvement <br /> Specialist
              </h2>
            </div>

            <div ref={rightRef} className="flex-1">
              <p className="text-lg">
                Welcome to LifetimeArt, your trusted home improvement experts,
                dedicated to transforming homes with precision and care. With
                years of experience in building kitchens, bathrooms, garages,
                and more, we take pride in delivering top-quality craftsmanship
                and a seamless customer experience. Our mission is to bring your
                vision to life while ensuring clear communication and expert
                guidance at every step. Let&apos;s create a home you&apos;ll
                love!
              </p>
            </div>
          </div>
        </div>

        <div ref={carouselWrapRef} className="my-20">
          <Carousel
            className="hidden md:block"
            plugins={[
              Autoscroll({
                speed: 2,
                startDelay: 500,
                direction: "forward",
                playOnInit: true,
              }),
            ]}
            opts={{ align: "start", loop: true }}
          >
            <CarouselContent>
              {imageLoop.map((src, index) => (
                <CarouselItem key={index} className="md:basis-1/3 lg:basis-1/4">
                  <div
                    className="about-carousel-item relative aspect-[400/500] w-full rounded-xl"
                    data-delay={(index % 5) * 0.1}
                  >
                    <Image
                      src={src}
                      alt={`Carousel image ${index + 1}`}
                      fill
                      priority
                      className="object-cover"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          <Carousel
            className="block md:hidden"
            opts={{ align: "start", loop: true }}
          >
            <CarouselContent>
              {imageLoop.slice(0, 5).map((src, index) => (
                <CarouselItem key={index}>
                  <div
                    className="about-carousel-item relative aspect-[400/500] w-full rounded-xl"
                    data-delay={index * 0.1}
                  >
                    <Image
                      src={src}
                      alt={`Carousel image ${index + 1}`}
                      fill
                      priority
                      className="object-cover"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        <div className="mx-auto grid max-w-[1200px] grid-cols-1 place-items-center gap-6 px-5 sm:grid-cols-2 lg:place-items-start xl:grid-cols-4">
          {stats.map((item, index) => (
            <div
              key={index}
              className="about-stat w-full"
              data-delay={index * 0.1}
            >
              <h3 className="mb-2 text-[4.5rem] not-italic font-light leading-[5.4rem] tracking-[-0.05rem]">
                {item.number}
              </h3>
              <h4 className="mb-2  h-[1.875rem] text-xl not-italic font-semibold leading-[1.875rem] tracking-[-0.0125rem]">
                {item.title}
              </h4>
              <p className="text-[#3D3D47] text-base not-italic font-normal leading-6 tracking-[-0.00625rem]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
