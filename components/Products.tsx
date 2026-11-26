import Image from "next/image";
import { site } from "@/content/site";
import { Icon } from "./Icons";
import { Reveal } from "./Reveal";

export function Products() {
  return (
    <section id="san-pham" className="scroll-mt-24 bg-products">
      <div className="mx-auto max-w-[1120px] px-5 py-20">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{site.productsIntro.title}</h2>
          <p className="mt-3 max-w-2xl text-lg text-muted">{site.productsIntro.body}</p>
        </Reveal>
        <div className="mt-12 space-y-8">
          {site.products.map((product, index) => (
            <Reveal key={product.name} delay={index * 60}>
              <article className="grid items-center gap-8 rounded-2xl border border-line bg-white p-6 md:grid-cols-2 md:p-8">
              <div className={index % 2 === 1 ? "md:order-2" : ""}>
                <p className="text-xs font-medium tracking-wide text-accent">{product.eyebrow}</p>
                <h3 className="mt-2 text-2xl font-semibold">{product.name}</h3>
                <p className="mt-3 leading-7 text-muted">{product.body}</p>
                <ul className="mt-5 space-y-2">
                  {product.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 520px, 100vw"
                />
              </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
