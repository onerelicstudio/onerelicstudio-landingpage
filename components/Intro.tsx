import { site } from "@/content/site";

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
          <div id="tu-van" className="scroll-mt-24 rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Nhận tư vấn</h2>
            <p className="mt-1 text-sm leading-6 text-muted">
              Gửi email trực tiếp. OneRelicStudio sẽ liên hệ lại.
            </p>
            <a
              href={site.company.consultHref}
              className="mt-5 flex h-11 items-center justify-center rounded-full bg-accent text-sm font-medium text-white hover:bg-accent-dark"
            >
              Gửi mail
            </a>
            <p className="mt-3 text-center text-sm text-muted">{site.company.consultEmail}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
