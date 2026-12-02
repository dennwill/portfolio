import { MdRocketLaunch } from "react-icons/md";
import { HiOutlineSparkles } from "react-icons/hi2";
import { TbAutomation } from "react-icons/tb";
import Reveal from "./reveal";
import Section from "./section";

const services = [
  {
    icon: HiOutlineSparkles,
    title: "AI-Powered Web Applications",
    body: "I build full-stack web apps with intelligence built in — chatbots, semantic search, and generative features powered by your own data.",
  },
  {
    icon: MdRocketLaunch,
    title: "High-Converting Landing Pages",
    body: "I design blazing-fast, mobile-first landing pages and SaaS sites built to convert visitors and rank on search.",
  },
  {
    icon: TbAutomation,
    title: "Workflow Automation & AI Integrations",
    body: "I connect your tools and wire AI into your existing workflows — automating repetitive work and giving you your time back.",
  },
];

export default function Services() {
  return (
    <Section
      id="services"
      title="my services"
      sticky={false}
      intro="I offer a variety of services to help you achieve your goals. Here are some of the services I provide:"
    >
      <ul className="border-t border-border">
        {services.map(({ icon: Icon, title, body }, i) => (
          <li key={title} className="border-b border-border">
            <Reveal
              index={i + 1}
              className="group grid grid-cols-[2.5rem_1fr] gap-x-4 py-8 md:grid-cols-[4rem_1fr_auto] md:gap-x-6 md:py-10"
            >
              <span className="pt-2 text-sm text-muted-foreground tabular-nums">0{i + 1}</span>
              <div>
                <h3 className="text-[clamp(1.5rem,2.6vw,2.25rem)] tracking-[-0.01em]">{title}</h3>
                <p className="mt-3 max-w-xl text-base leading-relaxed">{body}</p>
              </div>
              <Icon
                aria-hidden="true"
                className="hidden size-10 text-muted-foreground transition-colors duration-150 group-hover:text-coral md:block"
              />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
