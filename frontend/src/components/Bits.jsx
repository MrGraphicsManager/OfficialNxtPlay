import { Link } from "react-router-dom";
import { STATUS_LABEL } from "@/lib/format";

export const Logo = ({ className = "h-7" }) => (
  <Link to="/" data-testid="nav-logo" className="shrink-0 inline-flex items-center gap-2.5 group">
    <img src="/nxtplay-logo.png" alt="NXTPLAY" className={`${className} w-auto`} />
  </Link>
);

export const PixelBadge = ({ children, className = "" }) => (
  <span className={`pixel-badge ${className}`}>{children}</span>
);

const STATUS_STYLE = {
  confirmed: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25",
  cancelled: "bg-red-500/10 text-red-300 border-red-500/25",
  payment_failed: "bg-red-500/10 text-red-300 border-red-500/25",
  expired: "bg-zinc-500/10 text-zinc-400 border-zinc-500/25",
  pending_payment: "bg-amber-500/10 text-amber-300 border-amber-500/25",
  pending: "bg-amber-500/10 text-amber-300 border-amber-500/25",
  initiated: "bg-amber-500/10 text-amber-300 border-amber-500/25",
  processed: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25",
  approved: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25",
  rejected: "bg-red-500/10 text-red-300 border-red-500/25",
  failed: "bg-red-500/10 text-red-300 border-red-500/25",
  captured: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25",
  created: "bg-zinc-500/10 text-zinc-400 border-zinc-500/25",
  active: "bg-primary/15 text-primary border-primary/30",
  inactive: "bg-zinc-500/10 text-zinc-400 border-zinc-500/25",
  settled: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25",
  unsettled: "bg-amber-500/10 text-amber-300 border-amber-500/25",
  checked_in: "bg-sky-500/10 text-sky-300 border-sky-500/25",
};

export const StatusBadge = ({ status, label, testId }) => (
  <span
    data-testid={testId}
    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium capitalize ${STATUS_STYLE[status] || STATUS_STYLE.created}`}
  >
    {label || STATUS_LABEL[status] || String(status || "").replace(/_/g, " ")}
  </span>
);

export const EmptyState = ({ title, text, action, testId = "empty-state" }) => (
  <div data-testid={testId} className="surface p-12 text-center border-dashed">
    <p className="headline text-2xl sm:text-3xl text-white mb-2">{title}</p>
    {text && <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">{text}</p>}
    {action && <div className="mt-6">{action}</div>}
  </div>
);

export const Stat = ({ label, value, testId, hint }) => (
  <div className="surface p-5 sm:p-6 flex flex-col justify-between" data-testid={testId}>
    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{label}</p>
    <p className="font-display font-bold text-3xl sm:text-4xl tracking-tight mt-2 text-white">{value}</p>
    {hint && <p className="text-xs text-muted-foreground mt-2">{hint}</p>}
  </div>
);

export const PageTitle = ({ title, sub, right }) => (
  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-white/10">
    <div>
      <h1 className="headline text-3xl sm:text-5xl text-white" data-testid="page-title">{title}</h1>
      {sub && <p className="text-muted-foreground text-sm sm:text-base mt-2 max-w-2xl">{sub}</p>}
    </div>
    {right}
  </div>
);

export const Field = ({ label, children, hint }) => (
  <label className="block space-y-2">
    <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">{label}</span>
    {children}
    {hint && <span className="block text-xs text-muted-foreground">{hint}</span>}
  </label>
);

export const NativeSelect = ({ value, onChange, options, placeholder, testId, className = "" }) => (
  <select data-testid={testId} value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={`field ${className}`}>
    {placeholder !== undefined && <option value="">{placeholder}</option>}
    {options.map((o) => (
      <option key={o.value} value={o.value}>{o.label}</option>
    ))}
  </select>
);

export const Table = ({ cols, rows, testId, empty = "Nothing here yet." }) => (
  <div className="surface overflow-x-auto" data-testid={testId}>
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground border-b border-white/10 bg-white/[0.02]">
          {cols.map((c) => <th key={c} className="px-4 py-3.5 whitespace-nowrap font-medium">{c}</th>)}
        </tr>
      </thead>
      <tbody className="divide-y divide-white/[0.06]">
        {rows.length === 0 ? (
          <tr><td colSpan={cols.length} className="px-4 py-10 text-center text-muted-foreground">{empty}</td></tr>
        ) : rows}
      </tbody>
    </table>
  </div>
);

export const Td = ({ children, className = "" }) => <td className={`px-4 py-3.5 whitespace-nowrap ${className}`}>{children}</td>;
