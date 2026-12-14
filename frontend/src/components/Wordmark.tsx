import { SITE_NAME } from "@/lib/brand";

/** Nome do site em serifada (cor herdada de quem usa). */
export default function Wordmark({ className = "text-[1.5rem]" }: { className?: string }) {
  return <span className={`font-serif font-medium leading-none tracking-wide ${className}`}>{SITE_NAME}</span>;
}
