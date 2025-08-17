"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";

import { footerData } from "@/lib/footerData";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Instagram, Music2, Twitter } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const colLeftRef = useRef<HTMLDivElement | null>(null);
  const colRightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (colLeftRef.current) {
        gsap.from(colLeftRef.current, {
          opacity: 0,
          y: 30,
          duration: 0.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: colLeftRef.current,
            start: "top 80%",
            once: true,
          },
        });
      }
      if (colRightRef.current) {
        gsap.from(colRightRef.current, {
          opacity: 0,
          y: 30,
          duration: 0.4,
          delay: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: colRightRef.current,
            start: "top 80%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="footer" ref={sectionRef} className="w-full">
      <div className="mx-auto max-w-[1440px] px-5">
        <Card className="bg-[#101014] p-10 text-white md:p-20">
          <div className="flex flex-col gap-5 md:flex-row md:gap-20">
            <div ref={colLeftRef} className="flex-1">
              <div className="flex flex-col gap-5">
                <Badge>Contact</Badge>
                <h3 className="text-white text-[3rem] font-medium">
                  Get in Touch
                </h3>
                <p className="text-[#D0D1DB] font-manrope text-[1.25rem]font-normal">
                  For any inquiries or to explore your vision further, we invite
                  you to contact our professional team using the details
                  provided below.
                </p>
                <p className="text-white font-manrope text-[1.125rem]">
                  <span className=" font-semibold">Office</span> 150 Old Park
                  Ln, London W1K 1QZ
                </p>
                <p className="text-white font-manrope text-[1.125rem]">
                  <span className="font-semibold">Email</span> hello@refit.com
                </p>
                <p className="text-white font-manrope text-[1.125rem]">
                  <span className="font-semibold">Telephone</span> 07716 534984
                </p>
              </div>

              <Separator className="my-4 bg-gray-300" />

              <div className="flex flex-col gap-4">
                <p className="text-white font-manrope text-[1.125rem]font-semibold">
                  Follow Us
                </p>
                <div className="flex flex-row gap-4">
                  <Link
                    href="#"
                    className="transition-colors duration-200 text-white hover:text-gray-300"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-5 w-5" />
                  </Link>
                  <Link
                    href="#"
                    className="transition-colors duration-200 text-white hover:text-gray-300"
                    aria-label="Music"
                  >
                    <Music2 className="h-5 w-5" />
                  </Link>
                  <Link
                    href="#"
                    className="transition-colors duration-200 text-white hover:text-gray-300"
                    aria-label="Twitter"
                  >
                    <Twitter className="h-5 w-5" />
                  </Link>
                </div>
              </div>
            </div>

            <div ref={colRightRef} className="flex-1">
              <Card>
                <div className="p-4">
                  <form className="space-y-4">
                    <div>
                      <Label
                        htmlFor="name"
                        className="mb-2 text-sm font-medium"
                      >
                        Name
                      </Label>
                      <Input id="name" type="text" placeholder="John Smith" />
                    </div>

                    <div>
                      <Label
                        htmlFor="email"
                        className="mb-2 text-sm font-medium"
                      >
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="johnsmith@gmail.com"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="phone"
                        className="mb-2 text-sm font-medium"
                      >
                        Phone Number
                      </Label>
                      <Input id="phone" type="tel" placeholder="44162819231" />
                    </div>

                    <div>
                      <Label
                        htmlFor="message"
                        className="mb-2 text-sm font-medium"
                      >
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        placeholder="Hello, I'd like to enquire about..."
                        className="min-h-[100px]"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-[#101014BF] text-white hover:bg-gray-800"
                    >
                      Send Message
                    </Button>
                  </form>
                </div>
              </Card>
            </div>
          </div>
        </Card>

        <div className="mt-3 rounded-t-lg bg-[#101014] p-10 text-white md:p-20">
          <div className="flex flex-col justify-between gap-20 md:flex-row">
            <div className="flex-1">
              <div className="flex items-center gap-[0.3rem]">
                <Image
                  src="/logo.svg"
                  alt="LifetimeArt Logo"
                  width={40}
                  height={40}
                />
                <h1 className="font-manrope text-[1.45rem] font-medium text-white">
                  LifetimeArt
                </h1>
              </div>
            </div>

            <div>
              <h4 className="mb-10 text-white text-[1.5rem] font-medium">
                Quick Links
              </h4>
              <div className="flex flex-wrap">
                {footerData.map(({ href, label }) => (
                  <Link
                    key={label}
                    href={href}
                    className="mb-3 w-1/2 text-gray-400"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Separator className="my-4" />
          <p>&copy; 2023 Lifetime Art. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
};

export default Footer;
