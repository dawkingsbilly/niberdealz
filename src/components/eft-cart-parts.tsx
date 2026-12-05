import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { CartItem } from "@/lib/cart";
const money = (value: number) => `R${value.toLocaleString("en-ZA", { minimumFractionDigits: value % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
export function CopyPaymentField({ label, value }: { label: string; value: string }) {
  const copyValue = async () => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${label} copied.`);
    } catch {
      toast.error(`Could not copy ${label.toLowerCase()}. Select and copy it manually.`);
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border p-3">
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <code className="block break-all text-sm font-medium">{value}</code>
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={copyValue}
        aria-label={`Copy ${label}`}
      >
        Copy
      </Button>
    </div>
  );
}

export function CartLine({
  item,
  onQty,
  onComment,
  onRemove,
}: {
  item: CartItem;
  onQty: (qty: number) => void;
  onComment: (value: string) => void;
  onRemove: () => void;
}) {
  return (
    <article className="rounded-2xl border bg-card p-4 flex gap-4">
      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-muted">
        {item.image_url && (
          <img
            src={item.image_url}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex gap-3 justify-between">
          <div>
            <h2 className="font-semibold">{item.title}</h2>
            {item.size && (
              <p className="text-xs text-muted-foreground">
                {item.size}
                {item.color ? ` · ${item.color}` : ""}
              </p>
            )}
          </div>
          <button
            onClick={onRemove}
            aria-label="Remove item"
            className="text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-1 font-display text-lg font-bold">{money(item.price_zar)}</p>
        <div className="mt-2 flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => onQty(item.qty - 1)}>
            -
          </Button>
          <span className="w-6 text-center text-sm font-semibold">{item.qty}</span>
          <Button variant="outline" size="icon" onClick={() => onQty(item.qty + 1)}>
            +
          </Button>
        </div>
        <Input
          className="mt-3 h-9 text-xs"
          value={item.comment}
          onChange={(e) => onComment(e.target.value)}
          placeholder="Note for NiberDealz (optional)"
        />
      </div>
    </article>
  );
}
