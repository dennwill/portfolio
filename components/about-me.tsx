import { Fragment } from "react";
import { cn } from "@/lib/utils";
import { FaCode } from "react-icons/fa6";
import { IoSchoolSharp } from "react-icons/io5";
import { FaSuitcase } from "react-icons/fa";
import ParallaxImage from "./parallax-image";
import Reveal from "./reveal";
import Section from "./section";

const stack = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python"] },
  { group: "Frontend", items: ["Next.js", "React", "Vue", "Tailwind CSS"] },
  { group: "Mobile & desktop", items: ["React Native (Expo)", "Electron"] },
  { group: "Backend", items: ["Supabase", "Firebase", "Flask"] },
];

const highlights = [
  {
    icon: FaCode,
    label: "Stack",
    wide: true,
    body: (
      <dl className="grid grid-cols-2 gap-x-6 gap-y-4 lg:grid-cols-4">
        {stack.map(({ group, items }) => (
          <div key={group}>
            <dt className="text-xs">{group}</dt>
            {/* keep each name on one line */}
            <dd className="mt-0.5 text-foreground">
              {items.map((item, i) => (
                <Fragment key={item}>
                  <span className="whitespace-nowrap">{item}</span>
                  {i < items.length - 1 && ", "}
                </Fragment>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    icon: IoSchoolSharp,
    label: "Education",
    body: (
      <>
        Binus International University <br /> La Trobe University
      </>
    ),
  },
  {
    icon: FaSuitcase,
    label: "Projects",
    body: (
      <>
        Built <span className="text-foreground">5+</span> projects
      </>
    ),
  },
];

export default function AboutMe() {
  return (
    <Section
      id="about-me"
      title="about me"
      sticky={false}
      aside={
        <div className="relative mt-10 w-fit lg:min-h-80 lg:w-full lg:flex-1">
          <ParallaxImage
            width={250}
            height={250}
            sizes="(min-width: 1024px) 440px, 250px"
            src="/optimized/me.webp"
            alt="A photo of me"
            className="lg:absolute lg:inset-0"
            imageClassName="lg:h-full lg:w-full lg:object-cover"
          />
        </div>
      }
    >
      <Reveal index={1}>
        <p className="max-w-2xl font-display text-[clamp(1.375rem,2.4vw,1.875rem)] leading-snug text-foreground">
          My name is Dennis William.
        </p>
        <p className="mt-5 max-w-2xl text-base leading-relaxed md:text-lg">
          I am currently pursuing Bachelors of Computer Science in BINUS International University as well as Software
          Engineering Degree in La Trobe University, with hands-on experience in administration, software development
          projects and organizational support. Personally, I would describe myself as a determined person always
          looking for opportunities to grow.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {highlights.map(({ icon: Icon, label, body, wide }, i) => (
          <Reveal
            key={label}
            index={i + 2}
            className={cn(
              "flex min-h-56 flex-col rounded-[1.25rem] border border-hairline bg-card p-6 md:rounded-[2rem] md:p-7",
              wide && "sm:col-span-2",
            )}
          >
            <Icon aria-hidden="true" className="size-7 text-sage" />
            <h3 className="mt-auto pt-10 text-xl">{label}</h3>
            <div className="mt-3 text-sm leading-relaxed">{body}</div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
