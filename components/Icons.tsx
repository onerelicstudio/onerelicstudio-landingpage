type IconName = "manual" | "data" | "shield" | "trend" | "guide" | "check" | "menu" | "close";

const paths: Record<IconName, string> = {
  manual:
    "M7 3.5h7.2L19 8.2V20.5H7V3.5Zm7 0V8h4.5M9.5 12.5h7M9.5 16h5",
  data: "M5 7.5c0-1.4 3.1-2.5 7-2.5s7 1.1 7 2.5-3.1 2.5-7 2.5-7-1.1-7-2.5Zm0 0v4.5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V7.5M5 12v4.5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V12",
  shield: "M12 3.5 19 6.2v5.3c0 4.2-2.8 7.2-7 8.9-4.2-1.7-7-4.7-7-8.9V6.2L12 3.5Z",
  trend: "M4 17.5 9 12l3 3 6.5-7M14 8h4.5V12.5",
  guide: "M5 5.5h6.2A2.8 2.8 0 0 1 14 8.3V19a2.2 2.2 0 0 0-2.2-2.2H5V5.5Zm14 0h-6.2A2.8 2.8 0 0 0 10 8.3V19a2.2 2.2 0 0 1 2.2-2.2H19V5.5Z",
  check: "M5 12.5 9.2 16.5 19 7.5",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
};

export function Icon({ name, className = "h-6 w-6" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <path d={paths[name]} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
