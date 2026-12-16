import { useLocation } from "@tanstack/react-router";

export function PageMotion({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  return <div key={pathname} className="page-enter">{children}</div>;
}
