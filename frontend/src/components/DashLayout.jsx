import { NavLink, useNavigate } from "react-router-dom";
import { LogOut, UserCircle2 } from "lucide-react";
import { Logo } from "@/components/Bits";
import { useAuth } from "@/lib/auth";

export default function DashLayout({ items, children, headerCenter, headerRight, roleLabel }) {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 bg-[#050505]/90 backdrop-blur-xl border-b border-white/10">
        <div className="px-4 sm:px-6 h-16 flex items-center gap-3 justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <Logo className="h-6" />
            <span className="hidden sm:inline-flex items-center font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground border-l border-white/15 pl-3">
              {roleLabel}
            </span>
          </div>
          <div className="min-w-0 flex-1 flex justify-center">{headerCenter}</div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            {headerRight}
            <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground px-2.5 py-1.5 rounded-full border border-white/10 bg-white/[0.02]" data-testid="dash-profile">
              <UserCircle2 className="w-4 h-4 text-white/70" /> <span className="max-w-[140px] truncate text-white/90">{user?.name}</span>
            </div>
            <button
              data-testid="dash-logout-btn"
              onClick={() => { logout(); nav("/login"); }}
              className="p-2 rounded-full border border-transparent hover:border-white/15 hover:bg-white/5 transition-colors"
              aria-label="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
        <nav className="md:hidden flex gap-1.5 overflow-x-auto no-scrollbar px-3 pb-2.5">
          {items.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              end={i.end}
              data-testid={`m-nav-${i.id}`}
              className={({ isActive }) =>
                `px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive ? "bg-primary text-primary-foreground font-semibold" : "text-muted-foreground bg-white/[0.04] border border-white/10"
                }`
              }
            >
              {i.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <div className="flex">
        <aside className="hidden md:block w-64 shrink-0 border-r border-white/10 min-h-[calc(100vh-4rem)] p-4 space-y-1 bg-[#070707]">
          {items.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              end={i.end}
              data-testid={`nav-${i.id}`}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "text-muted-foreground hover:bg-white/[0.04] hover:text-white"
                }`
              }
            >
              {i.icon && <i.icon className="w-4 h-4" />} {i.label}
            </NavLink>
          ))}
        </aside>
        <main className="flex-1 min-w-0 p-4 sm:p-8 lg:p-10 fade-up">{children}</main>
      </div>
    </div>
  );
}
