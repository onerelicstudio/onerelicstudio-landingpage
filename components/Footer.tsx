import Image from "next/image";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-4 px-5 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Image
            src="/logo.png"
            alt={site.company.name}
            width={1020}
            height={160}
            className="h-8 w-auto rounded-md"
          />
          <p className="max-w-md">{site.company.tagline}</p>
        </div>
        <div className="flex flex-col gap-1 md:items-end">
          <a href={`mailto:${site.company.email}`} className="hover:text-ink">
            {site.company.email}
          </a>
          <a href={site.company.phoneHref} className="hover:text-ink">
            {site.company.phone}
          </a>
        </div>
      </div>
    </footer>
  );
}
