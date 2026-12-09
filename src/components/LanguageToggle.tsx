"use client";

import { useLanguage } from "./LanguageProvider";
import { cn } from "@/lib/utils";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex h-9 items-center rounded-lg border border-line p-0.5 font-mono text-xs" role="group" aria-label="Language">
      {(["id", "en"] as const).map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => setLanguage(item)}
          aria-pressed={language === item}
          className={cn(
            "h-8 min-w-9 rounded-md px-2 uppercase transition-colors duration-200",
            language === item ? "bg-raised text-ink" : "text-mute hover:text-ink"
          )}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
