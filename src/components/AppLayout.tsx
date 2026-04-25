import { Link, useLocation } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Plug,
  Database,
  Boxes,
  GitBranch,
  History,
  ShieldCheck,
  Bell,
  Settings,
  Search,
  Workflow,
} from "lucide-react";
import type { ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type NavItem = { to: string; label: string; icon: typeof LayoutDashboard; exact?: boolean };
const nav: NavItem[] = [
  { to: "/app", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/app/connectors", label: "Conectores", icon: Plug },
  { to: "/app/sources", label: "Origens", icon: Database },
  { to: "/app/destinations", label: "Destinos", icon: Boxes },
  { to: "/app/pipelines", label: "Pipelines", icon: GitBranch },
  { to: "/app/executions", label: "Execuções", icon: History },
  { to: "/app/quality", label: "Qualidade", icon: ShieldCheck },
  { to: "/app/alerts", label: "Alertas", icon: Bell },
  { to: "/app/settings", label: "Configurações", icon: Settings },
];

export function AppLayout({ children }: { children: ReactNode }) {
  const location = useLocation();
  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground md:flex">
        <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-primary shadow-glow">
            <Workflow className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold">DataFlow</div>
            <div className="text-[11px] text-sidebar-foreground/60">Manager</div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = item.exact
              ? location.pathname === item.to
              : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-smooth",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-card-soft"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-primary/20 text-primary-foreground">DM</AvatarFallback>
            </Avatar>
            <div className="min-w-0 leading-tight">
              <div className="truncate text-sm font-medium">Acme Data Co.</div>
              <div className="truncate text-xs text-sidebar-foreground/60">
                workspace · production
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-border bg-background/80 px-6 backdrop-blur">
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Buscar pipelines, conectores, execuções…" className="pl-9" />
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="gap-1.5 border-success/30 bg-success/10 text-success">
              <span className="h-1.5 w-1.5 rounded-full bg-success" /> Sistema operacional
            </Badge>
            <button className="relative flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted transition-smooth">
              <Bell className="h-4 w-4" />
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-semibold text-destructive-foreground">
                3
              </span>
            </button>
          </div>
        </header>
        <main className="flex-1 px-6 py-6">{children}</main>
      </div>
    </div>
  );
}
