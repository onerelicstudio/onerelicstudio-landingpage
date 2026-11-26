import Image from "next/image";
import { site } from "@/content/site";
import { Reveal } from "./Reveal";

export function Partners() {
  return (
    <section id="doi-tac" className="scroll-mt-24 border-t border-line bg-spot">
      <div className="mx-auto max-w-[1120px] px-5 py-20">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{site.partners.title}</h2>
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {site.partners.items.map((partner, index) => (
            <li key={partner.name}>
              <Reveal delay={index * 90}>
                <div className="grid h-40 place-items-center overflow-hidden rounded-2xl border border-line bg-white px-8">
                  <Image
                    src={partner.image}
                    alt={partner.name}
                    width={320}
                    height={160}
                    className={`w-auto max-w-full object-contain ${
                      partner.name === "Thiên An" ? "max-h-28 scale-[1.7]" : "max-h-32"
                    }`}
                  />
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
