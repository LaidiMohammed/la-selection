import { formatPrice, discountPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

interface PriceProps {
  price: number;
  compareAtPrice?: number;
  className?: string;
  size?: "sm" | "md";
}

export function Price({ price, compareAtPrice, className, size = "md" }: PriceProps) {
  const discount = discountPercent(price, compareAtPrice);
  return (
    <div className={cn("flex items-baseline gap-2", className)}>
      <span className={cn("font-semibold text-white", size === "md" ? "text-base" : "text-sm")}>
        {formatPrice(price)}
      </span>
      {compareAtPrice && compareAtPrice > price && (
        <>
          <span className={cn("text-white/35 line-through", size === "md" ? "text-sm" : "text-xs")}>
            {formatPrice(compareAtPrice)}
          </span>
          {discount && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-gold-light">
              −{discount}%
            </span>
          )}
        </>
      )}
    </div>
  );
}
