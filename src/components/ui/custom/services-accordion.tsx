import * as AccordionPrimitive from "@radix-ui/react-accordion";
import React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from "@/components/ui/accordion";
import { PlusIcon } from "lucide-react";

type ServicesAccordionItem = {
  svg: string;
  title: string;
  content: string;
};

type ServicesAccordionProps = {
  items: ServicesAccordionItem[];
};

export function ServicesAccordion({ items }: ServicesAccordionProps) {
  return (
    <Accordion
      type="single"
      collapsible
      className="flex max-w-[42.5rem] min-w-[18.125rem] flex-col items-start flex-[1_0_0]"
      defaultValue="item-1"
    >
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          value={`item-${index + 1}`}
          className="w-full items-start gap-5 pb-8"
        >
          <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger
              data-slot="accordion-trigger"
              className="focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-45"
            >
              <span className="flex items-center gap-4">
                <img
                  src={item.svg}
                  alt={item.title}
                  className="size-10 shrink-0"
                />
                <span className="text-[#101014] font-manrope text-xl not-italic font-medium leading-[1.5rem] tracking-[-0.0125rem]">
                  {item.title}
                </span>
              </span>
              <PlusIcon className="text-muted-foreground pointer-events-none size-6 shrink-0 transition-transform duration-200" />
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionContent className="text-[#3D3D47] font-manrope text-base not-italic font-normal leading-[1.7rem] tracking-[-0.00625rem]">
            {item.content}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
