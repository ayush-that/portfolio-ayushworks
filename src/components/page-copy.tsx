import { ReactNode } from "react";
import { cn } from "~/lib/utils";

export const pageGridClass = "grid gap-8 sm:gap-4 md:grid-cols-3";
export const pageCopyClass = "min-w-0 space-y-4 md:col-span-2";

export const PageCopy = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn(pageCopyClass, className)}>{children}</div>
);
