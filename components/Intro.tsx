import { site } from "@/content/site";
import { ContactForm } from "./ContactForm";

export function Intro() {
  return (
    <section className="border-b border-line bg-hero">
      <div className="mx-auto grid max-w-[1120px] items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
        <div className="enter">
          <p className="text-sm font-medium tracking-wide text-accent">{site.hero.eyebrow}</p>
          <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            {site.hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-muted">{site.hero.body}</p>
        </div>
        <div className="enter" style={{ animationDelay: "0.15s" }}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
