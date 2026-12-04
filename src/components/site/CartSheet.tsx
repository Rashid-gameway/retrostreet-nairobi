import { MessageCircle, Trash2 } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cartOrderMessage, cartTotal, useCart } from "@/lib/cart";
import { formatKsh, whatsappLink } from "@/lib/site";

export function CartSheet() {
  const { items, remove, open, setOpen } = useCart();
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl uppercase">Your Cart - Checkout via WhatsApp</SheetTitle>
          <SheetDescription>{items.length} item{items.length === 1 ? "" : "s"} in your basket</SheetDescription>
        </SheetHeader>
        {items.length > 0 && (
          <a href={whatsappLink(cartOrderMessage(items))} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-whatsapp px-4 py-4 text-center font-bold uppercase tracking-wide text-snow hover:opacity-90">
            <MessageCircle className="size-5 shrink-0" /> Checkout on WhatsApp - Send Order
          </a>
        )}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <p className="py-10 text-center text-muted-foreground">Your basket is empty. Tap ADD TO CART on any product.</p>
          ) : (
            <ul className="divide-y">
              {items.map((p, i) => (
                <li key={`${p.id}-${i}`} className="flex items-center gap-3 py-3">
                  <img src={p.image} alt={p.name} className="size-16 shrink-0 object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold uppercase">{p.name}</p>
                    <p className="text-brand">{formatKsh(p.price)}</p>
                  </div>
                  <button onClick={() => remove(i)} aria-label={`Remove ${p.name}`} className="p-2 text-muted-foreground hover:text-brand">
                    <Trash2 className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        {items.length > 0 && (
          <p className="border-t pt-3 font-display text-xl">Total: {formatKsh(cartTotal(items))}</p>
        )}
      </SheetContent>
    </Sheet>
  );
}
