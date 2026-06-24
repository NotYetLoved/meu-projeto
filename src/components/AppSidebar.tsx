import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  Briefcase,
  MapPin,
  Scale,
  BarChart3,
  User,
  LogOut,
} from "lucide-react";
import { KalunduLogo } from "./KalunduLogo";

const nav: { to: string; label: string; icon: typeof LayoutDashboard; exact?: boolean }[] = [
  { to: "/app", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/app/biblioteca", label: "Biblioteca", icon: BookOpen },
  { to: "/app/secretaria", label: "Secretaria", icon: FileText },
  { to: "/app/estagios", label: "Estágios", icon: Briefcase },
  { to: "/app/hubs", label: "Hubs", icon: MapPin },
  { to: "/app/juridico", label: "Jurídico", icon: Scale },
  { to: "/app/admin", label: "Admin", icon: BarChart3 },
];

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border/60 bg-sidebar/80 backdrop-blur-xl">
      <div className="px-6 py-6">
        <Link to="/">
          <KalunduLogo />
        </Link>
        <p className="mt-1 pl-10 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          A universidade no bolso
        </p>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {nav.map((item) => {
          const active = item.exact ? pathname === item.to : pathname.startsWith(item.to);
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to as "/app"}
              className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all ${
                active
                  ? "bg-gold/10 text-gold border border-gold/20"
                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={1.5} />
              <span>{item.label}</span>
              {active && <span className="ml-auto h-1 w-1 rounded-full bg-gold" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-border/60 space-y-1">
        <Link
          to="/app/perfil"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-sidebar-foreground/80 hover:bg-sidebar-accent transition-all"
        >
          <div className="h-7 w-7 rounded-full bg-gradient-to-br from-gold to-gold-soft flex items-center justify-center text-[11px] font-medium text-midnight">
            NM
          </div>
          <div className="flex-1 min-w-0">
            <p className="truncate text-foreground">Nzinga Manuel</p>
            <p className="truncate text-[10px] text-muted-foreground">Direito · 4º sem.</p>
          </div>
        </Link>
        <Link
          to="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <LogOut className="h-3.5 w-3.5" /> Sair
        </Link>
      </div>
    </aside>
  );
}
