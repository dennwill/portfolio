import { Button } from "@/components/ui/button";
import { FaDownload } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import InteractiveDotGrid from "@/components/interactive-dot-grid";

const stagger = (i: number) => ({ animationDelay: `${0.1 + i * 0.2}s` });

export default function Headers() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden px-4 pt-28 pb-20 sm:px-6">
      <div aria-hidden="true" className="absolute inset-0 z-0">
        <InteractiveDotGrid />
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 55% 65% at 22% 55%, var(--background) 25%, transparent 100%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1290px]">
        <div className="animate-rise" style={stagger(0)}>
          <Image
            src="/optimized/me2.webp"
            alt="Dennis William"
            width={112}
            height={112}
            priority
            className="size-20 rounded-full object-cover ring-1 ring-hairline md:size-28"
          />
        </div>

        <h1
          className="animate-rise mt-10 max-w-4xl text-[clamp(2.75rem,7vw,5.5rem)] font-medium tracking-[-0.045em]"
          style={stagger(1)}
        >
          hi, i&apos;m <span className="cursor-blink text-coral">Dennis William</span>
        </h1>

        <p
          className="animate-rise mt-6 max-w-2xl font-display text-[clamp(1.375rem,2.6vw,2rem)] leading-snug text-foreground/90"
          style={stagger(2)}
        >
          Aspiring Software Engineering Undergraduate based in Indonesia.
        </p>

        <p className="animate-rise mt-5 max-w-xl text-base leading-relaxed md:text-lg" style={stagger(3)}>
          I am a Computer Science student and software engineering enthusiast with over 2 years of experience designing
          and developing websites, web applications, mobile applications, and software systems.
        </p>

        <div className="animate-rise mt-10 flex flex-col gap-3 sm:flex-row" style={stagger(4)}>
          <Button asChild size="lg">
            <Link href="/#contact-me">contact me ↗</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="/DennisWilliam_CV.pdf" download="DennisWilliam_CV">
              download my cv <FaDownload />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
