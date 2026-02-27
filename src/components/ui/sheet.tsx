import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "./utils";

const Sheet = DialogPrimitive.Root;
const SheetTrigger = DialogPrimitive.Trigger;
const SheetClose = DialogPrimitive.Close;

const SheetContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm" />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed inset-y-0 right-0 z-50 flex w-72 flex-col border-l border-border/70 bg-black/95 px-5 py-5 shadow-soft-gold focus:outline-none",
        className
      )}
      {...props}
    >
      <button
        aria-label="Close menu"
        className="ml-auto flex h-8 w-8 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition hover:text-foreground"
        onClick={() => (props.onOpenChange as any)?.(false)}
      >
        <X className="h-4 w-4" />
      </button>
      <div className="mt-6 flex flex-1 flex-col gap-4">{children}</div>
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
));
SheetContent.displayName = DialogPrimitive.Content.displayName;

export { Sheet, SheetTrigger, SheetClose, SheetContent };

