// A rotating, punched film reel. The cutouts let the paper sticker show through.
import { useId } from "react";

export default function ReelMark({ size = 44 }) {
  const mask = useId();
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      className="shrink-0 motion-safe:animate-[spin_22s_linear_infinite]"
    >
      <defs>
        <mask id={mask}>
          <circle cx="24" cy="24" r="22" fill="white" />
          {Array.from({ length: 5 }, (_, i) => (
            <circle
              key={i}
              transform={`rotate(${72 * i} 24 24)`}
              cx="24"
              cy="11.2"
              r="5.5"
              fill="black"
            />
          ))}
        </mask>
      </defs>
      <circle cx="24" cy="24" r="22" fill="hsl(var(--background))" mask={`url(#${mask})`} />
      <circle cx="24" cy="24" r="20" fill="none" stroke="hsl(var(--primary))" strokeWidth=".65" />
      <circle cx="24" cy="24" r="4" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" />
    </svg>
  );
}
