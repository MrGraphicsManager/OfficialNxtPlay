import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Bits";
import { useAuth, homeFor } from "@/lib/auth";

const NAV = [
  { to: "/book", label: "Explore Venues", id: "explore" },
  { to: "/#how-it-works", label: "How It Works", id: "how" },
  { to: "/contact?topic=owner", label: "For Venue Owners", id: "owners" },
];

function AuthButtons({ onClick }) {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  if (user)
    return (
      <>
        <Button variant="ghost" className="rounded-full text-sm font-medium" data-testid="nav-dashboard-btn" onClick={() => { onClick?.(); nav(homeFor(user.role)); }}>
          {user.role === "customer" ? "My Bookings" : "Dashboard"}
        </Button>
        <Button variant="outline" className="rounded-full text-sm font-medium border-white/15 hover:bg-white hover:text-black" data-testid="nav-logout-btn" onClick={() => { onClick?.(); logout(); nav("/"); }}>
          Logout
        </Button>
      </>
    );
  return (
    <>
      <Button variant="ghost" asChild className="rounded-full text-sm font-medium text-muted-foreground hover:text-white" data-testid="nav-login-btn" onClick={onClick}>
        <Link to="/login">Login</Link>
      </Button>
      <Button asChild className="rounded-full text-sm font-semibold px-5" data-testid="nav-signup-btn" onClick={onClick}>
        <Link to="/signup">Sign Up</Link>
      </Button>
    </>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-[#050505]/85 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="hidden sm:inline-flex items-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground border-l border-white/15 pl-3">
            India
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          {NAV.map((n) => (
            <NavLink
              key={n.id}
              to={n.to}
              data-testid={`nav-${n.id}-link`}
              className={({ isActive }) => `transition-colors hover:text-white ${isActive ? "text-white" : ""}`}
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-2"><AuthButtons /></div>
        <button className="md:hidden p-2 rounded-lg hover:bg-white/5" data-testid="nav-mobile-toggle" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/10 px-4 py-5 space-y-1 bg-[#050505]" data-testid="nav-mobile-menu">
          {NAV.map((n) => (
            <Link key={n.id} to={n.to} onClick={() => setOpen(false)} className="block py-2.5 text-sm font-medium text-white/90 hover:text-primary">
              {n.label}
            </Link>
          ))}
          <div className="flex gap-2 pt-4 border-t border-white/10 mt-3"><AuthButtons onClick={() => setOpen(false)} /></div>
        </div>
      )}
    </header>
  );
}

const FOOT = [["About", "/about"], ["Contact", "/contact"], ["Terms", "/terms"], ["Privacy", "/privacy"], ["Cancellation Policy", "/cancellation-policy"]];

export function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 flex flex-col md:flex-row gap-8 md:items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Logo className="h-6" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground border-l border-white/15 pl-3">
              Pan-India Sports Network
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-3">© {new Date().getFullYear()} NXTPLAY · Built for players & venues across India</p>
        </div>
        <nav className="flex flex-wrap gap-x-7 gap-y-2 text-sm text-muted-foreground">
          {FOOT.map(([l, to]) => (
            <Link key={to} to={to} data-testid={`footer-${l.toLowerCase().replace(/ /g, "-")}-link`} className="hover:text-white transition-colors">
              {l}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1"><Outlet /></main>
      <Footer />
    </div>
  );
}
