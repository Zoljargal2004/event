import { ReactNode } from "react";

export const H6span = ({ children }: { children: ReactNode }) => (
  <span className="text-muted-foreground">
    {children}
  </span>
);
