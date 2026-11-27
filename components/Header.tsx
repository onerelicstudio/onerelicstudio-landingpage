"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/content/site";
import { Icon } from "./Icons";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-4 px-5">
        <a href="#tu-van" className="flex shrink-0 items-center">
          <Image
            src="/logo.png"
            alt={site.company.name}
            width={1020}
            height={160}
            priority
            className="h-8 w-auto rounded-md sm:h-9"
          />
        </a>
        <nav className="hidden items-center gap-6 text-sm text-muted md:flex">
          {site.nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={site.company.consultHref}
          className="hidden rounded-full bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark md:inline-flex"
        >
          Nhận tư vấn
        </a>
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-line md:hidden"
          aria-expanded={open}
          aria-label={open ? "Đóng menu" : "Mở menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
        </button>
      </div>
      {open ? (
        <nav className="border-t border-line px-5 py-3 md:hidden">
          <div className="mx-auto flex max-w-[1120px] flex-col gap-1">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-2 py-2 text-sm"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={site.company.consultHref}
              className="mt-2 rounded-full bg-accent px-4 py-2 text-center text-sm font-medium text-white"
              onClick={() => setOpen(false)}
            >
              Nhận tư vấn
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
