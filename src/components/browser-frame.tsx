import type { ReactNode } from "react";

// Puts a screenshot in a simple browser window, so it reads as a real product.
export function BrowserFrame({ address, children }: { address: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-card shadow-[0_20px_50px_-30px_rgba(0,0,0,0.3)] dark:border-line-dark dark:bg-card-dark">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2 dark:border-line-dark">
        <span className="size-2 rounded-full bg-line dark:bg-line-dark" />
        <span className="size-2 rounded-full bg-line dark:bg-line-dark" />
        <span className="size-2 rounded-full bg-line dark:bg-line-dark" />
        <span className="mx-auto max-w-[60%] truncate rounded-md bg-paper px-3 py-0.5 font-mono text-[11px] text-muted dark:bg-paper-dark dark:text-muted-dark">
          {address}
        </span>
        <span className="w-[42px]" />
      </div>
      {children}
    </div>
  );
}
