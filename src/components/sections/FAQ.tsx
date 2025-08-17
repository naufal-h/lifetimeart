"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";

import { faqData } from "@/lib/faqData";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const FAQ = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);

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

      gsap.utils.toArray<HTMLElement>(".faq-answer").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          x: 15,
          duration: 0.3,
          delay: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="faq" ref={sectionRef} className="w-full">
      <div className="mx-auto max-w-[1440px] px-10 py-10">
        <div className="flex flex-col gap-10 xl:flex-row">
          <div className="w-full flex-1">
            <div
              ref={headerRef}
              className="flex flex-col items-center gap-5 xl:items-start"
            >
              <Badge>FAQ</Badge>
              <h3 className="text-[#101014] font-manrope text-[3rem] font-medium">
                Answering Your Question
              </h3>
              <p className="text-[#3D3D47] font-manrope text-[1.25rem] font-normal">
                Got more questions? Send us your enquiry below
              </p>
              <button
                type="button"
                className="inline-flex items-center rounded-full bg-gray-200 px-6 py-3 text-lg font-medium text-black transition-colors duration-200 hover:bg-gray-300"
              >
                <span>Get in touch</span>
                <span className="ml-3 flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </button>
            </div>
          </div>

          <div className="w-full flex-2">
            <Accordion
              className="w-full"
              type="single"
              collapsible
              defaultValue="item-1"
            >
              {faqData.map(({ id, question, answer }) => (
                <AccordionItem
                  key={id}
                  value={id}
                  className="mb-2 rounded-md bg-secondary px-4"
                >
                  <AccordionTrigger>
                    <p className="text-[#101014] font-manrope text-[1.25rem] font-medium">
                      {question}
                    </p>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-[#3D3D47] font-manrope text-base font-normal">
                      {answer}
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

export default FAQ;
