"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { Reveal } from "./Reveal";

export function Process() {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const play = () => list.classList.add("is-playing");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      play();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        play();
        observer.disconnect();
      },
      { threshold: 0.35 },
    );

    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="quy-trinh" className="scroll-mt-24">
      <div className="mx-auto max-w-[1120px] px-5 py-20">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{site.process.title}</h2>
        </Reveal>
        <ol ref={listRef} className="process-graph">
          {site.process.steps.map((step, index) => (
            <li key={step.title} style={{ animationDelay: `${index * 0.12}s` }}>
              <span className="process-node">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-base font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
