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
      className="w-full"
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
              className="hover:text-gray-600 transition-colors duration-200"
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
