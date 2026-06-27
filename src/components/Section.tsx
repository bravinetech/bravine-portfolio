import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function Section({
  id,
  title,
  number,
  children,
}: {
  id: string;
  title: string;
  number: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 py-20">
      <Reveal>
        <h2 className="mb-10 flex items-center gap-3 text-2xl font-bold tracking-tight sm:text-3xl">
          <span className="font-mono text-base text-primary">{number}.</span>
          {title}
          <span className="ml-2 hidden h-px flex-1 bg-border sm:block" />
        </h2>
      </Reveal>
      {children}
    </section>
  );
}
