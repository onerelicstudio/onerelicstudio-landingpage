import { site } from "@/content/site";
import { Icon } from "./Icons";
import { Reveal } from "./Reveal";

const icons = ["manual", "data", "shield", "trend", "guide"] as const;

export function Problems() {
  return (
    <section id="van-de" className="scroll-mt-24 bg-grid">
      <div className="mx-auto max-w-[1120px] px-5 py-20">
        <Reveal>
          <h2 className="text-center text-3xl font-semibold tracking-tight md:text-4xl">{site.problems.title}</h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {site.problems.items.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 80}
              className={index === site.problems.items.length - 1 ? "sm:col-span-2" : ""}
            >
              <article className="h-full rounded-2xl border border-line bg-white p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-spot text-accent">
                  <Icon name={icons[index]} />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 leading-7 text-muted">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
