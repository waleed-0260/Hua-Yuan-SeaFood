import { cn } from "@/lib/utils";
import { ImageIcon } from "lucide-react";

type PlaceholderImageProps = {
  variant?: "dark" | "light";
  className?: string;
  label?: string;
};

export default function PlaceholderImage({
  variant = "dark",
  className,
  label,
}: PlaceholderImageProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2",
        variant === "dark" ? "bg-gray-800 text-gray-500" : "bg-gray-200 text-gray-400",
        className
      )}
    >
      <ImageIcon className="size-8" strokeWidth={1.25} />
      {label && <span className="text-xs tracking-wide uppercase">{label}</span>}
    </div>
  );
}
