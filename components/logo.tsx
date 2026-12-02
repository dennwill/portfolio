import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/#home"
      aria-label="Dennis William — back to top"
      className="font-display text-xl text-foreground tracking-[-0.02em] md:text-2xl"
    >
      dennwill<span className="text-coral">.</span>
    </Link>
  );
}
