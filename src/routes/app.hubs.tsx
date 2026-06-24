import { createFileRoute } from "@tanstack/react-router";
import { Wifi, Zap, Users, MapPin, QrCode, Clock } from "lucide-react";

export const Route = createFileRoute("/app/hubs")({
  head: () => ({ meta: [{ title: "Hubs · Kalundu" }] }),
  component: Hubs,
});

const hubs = [
  { name: "Kalundu · Maianga", city: "Luanda", seats: 48, free: 12, wifi: "Forte", power: "Estável", occupancy: 75 },
  { name: "Kalundu · Talatona", city: "Luanda", seats: 60, free: 28, wifi: "Forte", power: "Estável", occupancy: 53 },
  { name: "Kalundu · Viana", city: "Luanda", seats: 32, free: 4, wifi: "Médio", power: "Gerador", occupancy: 88 },
  { name: "Kalundu · Benguela", city: "Benguela", seats: 36, free: 19, wifi: "Forte", power: "Estável", occupancy: 47 },
  { name: "Kalundu · Huambo", city: "Huambo", seats: 28, free: 0, wifi: "Médio", power: "Estável", occupancy: 100 },
  { name: "Kalundu · Lubango", city: "Lubango", seats: 30, free: 22, wifi: "Forte", power: "Estável", occupancy: 27 },
];

function Hubs() {
  return (
    <div className="p-6 lg:p-10 space-y-8 animate-fade-up">
      <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-gold">Hubs físicos</p>
          <h1 className="font-serif text-4xl md:text-5xl mt-1">Encontra teu lugar.</h1>
          <p className="text-muted-foreground mt-1">Wi-Fi, energia e mesa garantidos. Check-in por QR.</p>
        </div>
        <div className="glass rounded-xl px-4 py-3 text-sm flex items-center gap-3">
          <QrCode className="h-5 w-5 text-gold" />
          <div>
            <p className="text-xs text-muted-foreground">Próximo check-in</p>
            <p className="text-foreground">Maianga · 14:00</p>
          </div>
        </div>
      </header>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {hubs.map((h, i) => {
          const full = h.free === 0;
          return (
            <article
              key={h.name}
              className="glass rounded-2xl overflow-hidden hover-lift animate-fade-up"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="relative aspect-[16/9] bg-gradient-to-br from-surface-elevated to-surface overflow-hidden">
                <div className="absolute inset-0 opacity-30" style={{
                  backgroundImage: "radial-gradient(circle at 20% 30%, var(--gold) 0%, transparent 40%), radial-gradient(circle at 80% 70%, var(--surface-elevated) 0%, transparent 50%)"
                }} />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gold/80">{h.city}</p>
                    <p className="font-serif text-lg">{h.name.split("·")[1]}</p>
                  </div>
                  <span className={`text-[10px] px-2 py-1 rounded-full border ${
                    full ? "bg-rose-400/10 text-rose-400 border-rose-400/20" : "bg-emerald-400/10 text-emerald-400 border-emerald-400/20"
                  }`}>
                    {full ? "Cheio" : `${h.free} vagas`}
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-muted-foreground inline-flex items-center gap-1"><Users className="h-3 w-3" /> Ocupação</span>
                    <span className="text-foreground">{h.occupancy}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-background/60 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${full ? "bg-rose-400" : h.occupancy > 70 ? "bg-gold" : "bg-emerald-400"}`}
                      style={{ width: `${h.occupancy}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-[11px] text-center">
                  <Stat icon={Wifi} label={h.wifi} />
                  <Stat icon={Zap} label={h.power} />
                  <Stat icon={Clock} label="06–22h" />
                </div>

                <button
                  disabled={full}
                  className="w-full bg-gold text-midnight rounded-lg py-2 text-sm font-medium hover:bg-gold-soft transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {full ? "Sem vagas agora" : "Reservar lugar"}
                </button>
              </div>
            </article>
          );
        })}
      </section>

      <section className="glass-strong rounded-2xl p-6 flex flex-col md:flex-row gap-4 items-center">
        <MapPin className="h-6 w-6 text-gold shrink-0" />
        <div className="flex-1">
          <p className="font-serif text-xl">9 hubs ativos em Angola</p>
          <p className="text-sm text-muted-foreground mt-1">Próxima abertura: Cabinda · Julho 2026</p>
        </div>
        <button className="glass px-4 py-2 rounded-lg text-sm hover:border-gold/30 transition-colors">
          Ver no mapa
        </button>
      </section>
    </div>
  );
}

function Stat({ icon: Icon, label }: { icon: typeof Wifi; label: string }) {
  return (
    <div className="glass rounded-lg py-2 px-1">
      <Icon className="h-3.5 w-3.5 mx-auto text-gold mb-1" strokeWidth={1.5} />
      <span className="text-muted-foreground">{label}</span>
    </div>
  );
}
