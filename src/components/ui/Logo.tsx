import { cn } from "@/lib/utils";

// The artwork in /logo.png is used as a mask, so the logo takes the gold from `.gold-logo` in globals.css.
export default function Logo({ className }: { className?: string }) {
    return <span role="img" aria-label="Universal Holdings" className={cn("gold-logo block aspect-[1196/246]", className)} />;
}
