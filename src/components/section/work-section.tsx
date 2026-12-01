/* eslint-disable @next/next/no-img-element */
"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { LogoImage } from "@/components/logo-image";
import { DATA } from "@/data/resume";
import { ArrowUpRight, ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function WorkSection() {
  // The first entry (the bachelor thesis) starts expanded so its poster is visible.
  const firstId = DATA.work[0]?.id;

  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={firstId}
      className="w-full grid gap-6"
    >
      {DATA.work.map((work) => (
        <AccordionItem
          key={work.id}
          value={work.id}
          className="w-full border-b-0 grid gap-2"
        >
          <AccordionTrigger className="hover:no-underline p-0 cursor-pointer transition-colors rounded-none group [&>svg]:hidden">
            <div className="flex items-center gap-x-3 justify-between w-full text-left">
              <div className="flex items-center gap-x-3 flex-1 min-w-0">
                <LogoImage
                  src={work.logoUrl}
                  alt={work.org}
                  fallback={work.logoText}
                />
                <div className="flex-1 min-w-0 gap-1 flex flex-col">
                  <div className="font-semibold leading-none flex items-center gap-2">
                    {work.org}
                    <span className="relative inline-flex items-center w-3.5 h-3.5">
                      <ChevronRight
                        className={cn(
                          "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-300 ease-out",
                          "translate-x-0 opacity-0",
                          "group-hover:translate-x-1 group-hover:opacity-100",
                          "group-data-[state=open]:opacity-0 group-data-[state=open]:translate-x-0"
                        )}
                      />
                      <ChevronDown
                        className={cn(
                          "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-200",
                          "opacity-0 rotate-0",
                          "group-data-[state=open]:opacity-100 group-data-[state=open]:rotate-180"
                        )}
                      />
                    </span>
                  </div>
                  <div className="font-sans text-sm text-muted-foreground">
                    {work.title}
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
                <span>{work.dates}</span>
                {work.location && (
                  <span className="hidden sm:inline">{work.location}</span>
                )}
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="p-0 ml-11 md:ml-13 text-xs sm:text-sm text-muted-foreground">
            <div className="flex flex-col gap-3 pt-1">
              {work.subtitle && (
                <p className="font-medium text-foreground/80">
                  {work.subtitle}
                </p>
              )}
              <p className="leading-relaxed">{work.description}</p>
              {work.media && (
                <a
                  href={work.media.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/media relative block w-full overflow-hidden rounded-xl border shadow-sm ring-2 ring-border/20 transition-all hover:ring-muted focus-visible:outline-none focus-visible:ring-ring"
                >
                  <img
                    src={work.media.imageUrl}
                    alt={`${work.title} poster`}
                    loading="lazy"
                    className="h-44 sm:h-56 w-full object-cover object-top transition-transform duration-500 group-hover/media:scale-[1.02]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg border bg-background/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
                    {work.media.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </a>
              )}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
