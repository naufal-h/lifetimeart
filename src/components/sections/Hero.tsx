"use client";

import { Badge } from "@/components/ui/badge";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const blockRef = useRef<HTMLDivElement | null>(null);
  const mobileImgWrapRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const descRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLButtonElement | null>(null);
  const desktopImgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (blockRef.current) {
        gsap.from(blockRef.current, {
          opacity: 0,
          duration: 0.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: blockRef.current,
            start: "top 85%",
            once: true,
          },
        });
      }

      if (mobileImgWrapRef.current) {
        const img =
          mobileImgWrapRef.current.querySelector<HTMLElement>(
            ".hero-mobile-image"
          );
        if (img) {
          gsap.fromTo(
            img,
            { opacity: 0, scale: 1.1 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.6,
              ease: "power2.out",
              delay: 0.2,
              scrollTrigger: {
                trigger: mobileImgWrapRef.current,
                start: "top 85%",
                once: true,
              },
            }
          );
        }
      }

      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 85%",
          once: true,
        },
      });

      if (badgeRef.current) {
        tl.from(
          badgeRef.current,
          { opacity: 0, y: -10, scale: 0.9, duration: 0.3 },
          0.2
        );
      }

      if (titleRef.current) {
        tl.from(titleRef.current, { opacity: 0, y: 20, duration: 0.4 }, 0.4);
      }
      if (descRef.current) {
        tl.from(descRef.current, { opacity: 0, y: 15, duration: 0.4 }, 0.6);
      }
      if (ctaRef.current) {
        tl.from(ctaRef.current, { opacity: 0, y: 10, duration: 0.3 }, 0.7);
      }

      if (desktopImgRef.current) {
        gsap.from(desktopImgRef.current, {
          opacity: 0,
          scale: 1.05,
          duration: 0.6,
          ease: "power2.out",
          delay: 0.3,
          scrollTrigger: {
            trigger: desktopImgRef.current,
            start: "top 90%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const onEnter = () => {
    if (!ctaRef.current) return;
    gsap.to(ctaRef.current, {
      y: -2,
      scale: 1.02,
      duration: 0.2,
      ease: "power2.out",
    });
  };
  const onLeave = () => {
    if (!ctaRef.current) return;
    gsap.to(ctaRef.current, {
      y: 0,
      scale: 1,
      duration: 0.2,
      ease: "power2.out",
    });
  };
  const onDown = () => {
    if (!ctaRef.current) return;
    gsap.to(ctaRef.current, {
      scale: 0.98,
      duration: 0.08,
      ease: "power2.inOut",
    });
  };
  const onUp = () => {
    if (!ctaRef.current) return;
    gsap.to(ctaRef.current, {
      scale: 1.02,
      duration: 0.08,
      ease: "power2.inOut",
    });
  };

  return (
    <section ref={sectionRef} className="w-full bg-[#101014] text-white">
      <div className="mx-auto max-w-[1320px] px-5 pb-10 pt-30 md:pt-10">
        <div
          ref={blockRef}
          className="items-center justify-between xl:flex xl:flex-row xl:gap-20"
        >
          <div className="relative h-[500px] w-full overflow-hidden rounded-xl p-5 xl:flex-1 xl:h-auto xl:p-0">
            <div ref={mobileImgWrapRef} className="absolute inset-0 xl:hidden">
              <div className="hero-mobile-image h-full w-full">
                <Image
                  src="/banner-image.png"
                  alt="Hero image"
                  fill
                  priority
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute inset-0 bg-black/40" />
            </div>

            <div
              ref={contentRef}
              className="relative z-10 flex h-full flex-col justify-end xl:justify-start"
            >
              <div ref={badgeRef}>
                <Badge className="mb-2 rounded-xl px-2 py-2">
                  <span className="mr-2 flex h-3 w-3 items-center justify-center rounded-full bg-gray-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  </span>
                  Available to work
                </Badge>
              </div>

              <h1
                ref={titleRef}
                className="mb-3 text-4xl lg:text-6xl tracking-tight"
              >
                Your trusted partner for&nbsp;quality home improvement
              </h1>

              <p ref={descRef} className="mb-4">
                LifetimeArt delivers expert home improvements, creating
                beautiful and functional spaces with quality craftsmanship.
              </p>

              <button
                ref={ctaRef}
                onMouseEnter={onEnter}
                onMouseLeave={onLeave}
                onMouseDown={onDown}
                onMouseUp={onUp}
                className="inline-flex w-fit items-center rounded-full bg-gray-200/10 px-3 py-2 text-md font-medium text-white transition-colors duration-300 hover:bg-gray-600 cursor-pointer"
              >
                <span>Work with us</span>
                <span className="ml-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-black">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>

          <div
            ref={desktopImgRef}
            className="relative hidden aspect-[652/835] w-full flex-1 overflow-hidden rounded-xl xl:block"
          >
            <Image
              src="/banner-image.png"
              alt="Hero image"
              fill
              priority
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
