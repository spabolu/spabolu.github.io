"use client";

import { useCallback, useEffect, useState } from "react";

type ThemeSetting = "system" | "dark" | "light";

const NEXT_SETTING: Record<ThemeSetting, ThemeSetting> = {
  system: "dark",
  dark: "light",
  light: "system",
};

const LABELS: Record<ThemeSetting, string> = {
  system: "Change theme (currently following system)",
  dark: "Change theme (currently dark)",
  light: "Change theme (currently light)",
};

function applyTheme(setting: ThemeSetting) {
  const root = document.documentElement;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolved =
    setting === "system" ? (prefersDark ? "dark" : "light") : setting;

  root.setAttribute("data-theme-setting", setting);
  root.setAttribute("data-theme", resolved);
}

export function ThemeToggle() {
  const [setting, setSetting] = useState<ThemeSetting>("system");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme-setting") as ThemeSetting | null;
    if (stored === "dark" || stored === "light" || stored === "system") {
      setSetting(stored);
    }
    setMounted(true);
  }, []);

  // Follow the OS when the user hasn't pinned an explicit theme.
  useEffect(() => {
    if (setting !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyTheme("system");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [setting]);

  const cycle = useCallback(() => {
    const next = NEXT_SETTING[setting];
    const root = document.documentElement;

    root.classList.add("transition");
    window.setTimeout(() => root.classList.remove("transition"), 260);

    localStorage.setItem("theme-setting", next);
    applyTheme(next);
    setSetting(next);
  }, [setting]);

  return (
    <button
      type="button"
      onClick={cycle}
      title="Change theme"
      aria-label={mounted ? LABELS[setting] : "Change color theme"}
      className="cursor-pointer p-2 text-text leading-none transition-colors hover:text-theme"
    >
      {/* Rendered only after mount so the icon can't contradict the pre-paint theme. */}
      <span className="block h-[1em] w-[1em]" suppressHydrationWarning>
        {mounted ? <ThemeIcon setting={setting} /> : null}
      </span>
    </button>
  );
}

function ThemeIcon({ setting }: { setting: ThemeSetting }) {
  if (setting === "dark") {
    return (
      <svg
        viewBox="0 0 384 512"
        fill="currentColor"
        aria-hidden="true"
        className="h-full w-full"
      >
        <title>Dark theme</title>
        <path d="M223.5 32C100 32 0 132.3 0 256S100 480 223.5 480c60.6 0 115.5-24.2 155.8-63.4 5-4.9 6.3-12.5 3.1-18.7s-10.1-9.7-17-8.5c-9.8 1.7-19.8 2.6-30.1 2.6-96.9 0-175.5-78.8-175.5-176 0-65.8 36-123.1 89.3-153.3 6.1-3.5 9.2-10.5 7.7-17.3s-7.3-11.9-14.3-12.5c-6.3-.5-12.6-.8-19-.8z" />
      </svg>
    );
  }

  if (setting === "light") {
    return (
      <svg
        viewBox="0 0 512 512"
        fill="currentColor"
        aria-hidden="true"
        className="h-full w-full"
      >
        <title>Light theme</title>
        <path d="M361.5 1.2c5 2.1 8.6 6.6 9.6 11.9L391 121l108 19.9c5.3 1 9.8 4.6 11.9 9.6s1.5 10.7-1.6 15.2L446.9 256l62.3 90.3c3.1 4.5 3.7 10.2 1.6 15.2s-6.6 8.6-11.9 9.6L391 391 371.1 499c-1 5.3-4.6 9.8-9.6 11.9s-10.7 1.5-15.2-1.6L256 446.9l-90.3 62.3c-4.5 3.1-10.2 3.7-15.2 1.6s-8.6-6.6-9.6-11.9L121 391 13 371.1c-5.3-1-9.8-4.6-11.9-9.6s-1.5-10.7 1.6-15.2L65.1 256 2.8 165.7c-3.1-4.5-3.7-10.2-1.6-15.2s6.6-8.6 11.9-9.6L121 121 140.9 13c1-5.3 4.6-9.8 9.6-11.9s10.7-1.5 15.2 1.6L256 65.1 346.3 2.8c4.5-3.1 10.2-3.7 15.2-1.6zM160 256a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zm224 0a128 128 0 1 0 -256 0 128 128 0 1 0 256 0z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 512 512"
      fill="currentColor"
      aria-hidden="true"
      className="h-full w-full"
    >
      <title>System theme</title>
      <path d="M256 0a256 256 0 1 0 0 512A256 256 0 1 0 256 0zM32 256a224 224 0 0 1 224-224l0 448A224 224 0 0 1 32 256z" />
    </svg>
  );
}
