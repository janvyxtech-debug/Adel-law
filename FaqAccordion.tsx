"use client";

import { useState } from "react";

export default function FaqAccordion({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="border-b border-gold/10">
            <button
              className="w-full flex items-center justify-between gap-5 py-6 text-right"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              <h3 className="font-bold text-base md:text-[17px]">{item.q}</h3>
              <span
                className={`relative shrink-0 w-6 h-6 rounded-full border border-gold-dim transition-transform duration-300 ${
                  isOpen ? "rotate-[135deg] border-gold" : ""
                }`}
              >
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-px bg-gold" />
                <span
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-2.5 bg-gold transition-opacity duration-300 ${
                    isOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
              </span>
            </button>
            <div
              className="overflow-hidden transition-[max-height] duration-500 ease-in-out"
              style={{ maxHeight: isOpen ? "220px" : "0px" }}
            >
              <p className="pb-6 text-muted text-sm leading-7 max-w-2xl">
                {item.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
