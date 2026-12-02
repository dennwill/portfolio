import { cn } from "@/lib/utils";
import Reveal from "./reveal";

type SectionProps = {
  id: string;
  title: string;
  intro?: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
  sticky?: boolean;
  children: React.ReactNode;
};

export default function Section({ id, title, intro, aside, className, sticky = true, children }: SectionProps) {
  return (
    <section id={id} className={cn("px-4 py-24 sm:px-6 md:py-32", className)}>
      <div className="mx-auto grid max-w-[1290px] gap-12 lg:grid-cols-[minmax(0,39fr)_minmax(0,61fr)] lg:gap-0">
        <Reveal className={cn("lg:pr-16", sticky ? "lg:sticky lg:top-32 lg:self-start" : "lg:flex lg:flex-col")}>
          <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] tracking-[-0.01em]">{title}</h2>
          {intro && <p className="mt-5 max-w-md text-base leading-relaxed md:text-lg">{intro}</p>}
          {aside}
        </Reveal>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
