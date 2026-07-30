"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function FaqAccordion({
  items,
  className,
}: {
  items: { q: string; a: string }[];
  className?: string;
}) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      className={cn("space-y-3", className)}
    >
      {items.map((item, i) => (
        <AccordionPrimitive.Item
          key={i}
          value={`item-${i}`}
          className="glass overflow-hidden rounded-2xl transition-colors
                     data-[state=open]:ring-1 data-[state=open]:ring-accent/25"
        >
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger
              className="group flex w-full items-start justify-between gap-6 p-6 text-left
                         transition-colors hover:text-accent"
            >
              <span className="text-base font-semibold">{item.q}</span>
              <span
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full
                           bg-accent/10 text-accent transition-transform duration-300 ease-premium
                           group-data-[state=open]:rotate-45"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>

          <AccordionPrimitive.Content className="overflow-hidden">
            <p className="prose-editorial max-w-none px-6 pb-6 pr-14">{item.a}</p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
