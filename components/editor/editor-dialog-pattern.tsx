import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface EditorDialogPatternProps {
  title: string;
  description?: string;
  footerActions?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function EditorDialogPattern({
  title,
  description,
  footerActions,
  children,
  className,
}: EditorDialogPatternProps) {
  return (
    <section
      className={cn(
        "grid gap-6 rounded-3xl border border-surface-border bg-elevated p-6 text-copy-primary shadow-2xl",
        className
      )}
    >
      <div className="grid gap-2">
        <h2 className="text-base font-semibold leading-none text-copy-primary">
          {title}
        </h2>
        {description ? (
          <p className="text-sm leading-6 text-copy-muted">{description}</p>
        ) : null}
      </div>

      {children ? <div className="grid gap-4">{children}</div> : null}

      {footerActions ? (
        <footer className="flex flex-col-reverse gap-2 border-t border-surface-border pt-4 sm:flex-row sm:justify-end">
          {footerActions}
        </footer>
      ) : null}
    </section>
  );
}
