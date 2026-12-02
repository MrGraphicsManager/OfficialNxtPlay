import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { imgUrl } from "@/lib/api";
import { inr, duration } from "@/lib/format";

export default function VenueCard({ v, query = "" }) {
  const cover = v.image_ids?.[0] ? imgUrl(v.image_ids[0]) : "/img/hero.jpg";
  return (
    <div className="group surface overflow-hidden lift flex flex-col" data-testid={`venue-card-${v.id}`}>
      <div className="relative aspect-[16/10] bg-muted overflow-hidden">
        <img
          src={cover}
          alt={v.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        {v.is_demo && (
          <span className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-widest bg-black/80 text-amber-300 border border-amber-400/30 px-2.5 py-1 rounded-full">
            Demo
          </span>
        )}
      </div>
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-bold text-2xl tracking-tight text-white leading-tight">{v.name}</h3>
        </div>
        <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 mt-1.5">
          <MapPin className="w-3.5 h-3.5 text-primary" /> {v.city}
        </p>
        <div className="flex flex-wrap gap-1.5 mt-4">
          {v.sports.map((s) => (
            <span key={s} className="text-xs px-2.5 py-0.5 rounded-full border border-white/10 bg-white/[0.03] text-white/85">
              {s}
            </span>
          ))}
        </div>
        <div className="flex items-end justify-between mt-auto pt-5 border-t border-white/10">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Starting from</p>
            <p className="font-display font-bold text-2xl text-white mt-0.5" data-testid="venue-card-price">
              {v.starting_price != null ? inr(v.starting_price) : "—"}
              {v.starting_slot_minutes && (
                <span className="text-xs text-muted-foreground font-body font-normal"> / {duration(v.starting_slot_minutes)}</span>
              )}
            </p>
          </div>
          <Button asChild size="sm" className="rounded-full px-4 font-semibold" data-testid={`venue-card-view-slots-${v.id}`}>
            <Link to={`/venues/${v.id}${query}`}>
              Book <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
