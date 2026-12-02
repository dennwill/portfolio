"use client";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative cursor-pointer p-2 text-muted-foreground transition-colors duration-150 hover:text-foreground"
      aria-label="Toggle Theme"
    >
      <Moon size={18} className="hidden dark:block" />
      <Sun size={18} className="block dark:hidden" />
    </button>
  );
}
