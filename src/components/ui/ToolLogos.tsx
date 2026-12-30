import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: number;
}

export function CanvaLogo({ className, size = 20 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <circle cx="12" cy="12" r="11" fill="#00C4CC" />
      <path
        d="M15.85 14.32C15.16 15.62 13.86 16.52 12.24 16.52C9.88 16.52 8.26 14.68 8.26 12.14C8.26 9.52 10.02 7.48 12.42 7.48C13.94 7.48 15.04 8.22 15.48 9.28C15.62 9.6 15.44 9.96 15.1 10.08C14.76 10.2 14.4 10.02 14.26 9.68C13.98 9.04 13.3 8.64 12.42 8.64C10.72 8.64 9.56 10.12 9.56 12.14C9.56 14.08 10.66 15.36 12.28 15.36C13.42 15.36 14.3 14.74 14.78 13.8C14.96 13.46 15.38 13.34 15.72 13.52C16.02 13.68 16.04 14.02 15.85 14.32Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function FigmaLogo({ className, size = 20 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path
        d="M8.5 22C10.433 22 12 20.433 12 18.5V15H8.5C6.567 15 5 16.567 5 18.5C5 20.433 6.567 22 8.5 22Z"
        fill="#0ACF83"
      />
      <path
        d="M5 12C5 10.067 6.567 8.5 8.5 8.5H12V15.5H8.5C6.567 15.5 5 13.933 5 12Z"
        fill="#A259FF"
      />
      <path
        d="M5 5.5C5 3.567 6.567 2 8.5 2H12V9H8.5C6.567 9 5 7.433 5 5.5Z"
        fill="#F24E1E"
      />
      <path
        d="M12 2H15.5C17.433 2 19 3.567 19 5.5C19 7.433 17.433 9 15.5 9H12V2Z"
        fill="#FF7262"
      />
      <path
        d="M19 12C19 13.933 17.433 15.5 15.5 15.5C13.567 15.5 12 13.933 12 12C12 10.067 13.567 8.5 15.5 8.5C17.433 8.5 19 10.067 19 12Z"
        fill="#1ABCFE"
      />
    </svg>
  );
}

export function ToolStackBadges({
  variant = "light",
  className,
}: {
  variant?: "light" | "muted";
  className?: string;
}) {
  const pillStyle =
    variant === "muted"
      ? "border-[#E2DFD7] bg-[#F7F6F2] text-[#18181B]"
      : "border-[#E2DFD7] bg-[#FFFFFF] text-[#18181B]";

  return (
    <div className={cn("inline-flex flex-wrap items-center gap-2", className)}>
      <span
        className={cn(
          "inline-flex items-center gap-2 rounded-[10px] border px-3 py-1.5 text-xs font-semibold",
          pillStyle
        )}
      >
        <CanvaLogo size={18} />
        <span>Canva</span>
      </span>
      <span
        className={cn(
          "inline-flex items-center gap-2 rounded-[10px] border px-3 py-1.5 text-xs font-semibold",
          pillStyle
        )}
      >
        <FigmaLogo size={18} />
        <span>Figma</span>
      </span>
    </div>
  );
}
