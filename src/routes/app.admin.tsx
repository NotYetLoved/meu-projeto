import { createFileRoute } from "@tanstack/react-router";
import { Users, Download, DollarSign, Building2, TrendingUp, MapPin } from "lucide-react";

export const Route = createFileRoute("/app/admin")({
  head: () => ({ meta: [{ title: "Admin · Kalundu" }] }),
  component: Admin,
});

const kpis = [
  { label: "Alunos ativos", value: "12,438", delta: "+8.4%", icon: Users },
  { label: "Receita mensal", value: "AOA 14.2M", delta: "+12%", icon: DollarSign },
  { label: "Downloads", value: "84,219", delta: "+22%", icon: Download },
  { label: "Universidades parceiras", value: "38", delta: "+4", icon: Building2 },
];

const universities = [
  { name: "Universidade Agostinho Neto", students: 4820, growth: "+12%" },
  { name: "Universidade Católica de Angola", students: 2104, growth: "+8%" },
  { name: "ISPRA", students: 1893, growth: "+15%" },
  { name: "Universidade Lusíada", students: 1240, growth: "+6%" },
  { name: "ISCED Luanda", students: 980, growth: "+9%" },
];

const series = [32, 45, 38, 56, 49, 67, 72, 80, 76, 88, 92, 105];

function Admin() {
  return (
    <div className="p-6 lg:p-10 space-y-8 animate-fade-up">
      <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-gold">Painel administrativo</p>
          <h1 className="font-serif text-4xl md:text-5xl mt-1">Visão geral da rede</h1>
          <p className="text-muted-foreground mt-1">Métricas em tempo real de toda a operação Kalundu.</p>
        </div>
        <div className="flex gap-2">
          {["7d", "30d", "90d", "12m"].map((p, i) => (
            <button
              key={p}
              className={`px-3 py-1.5 rounded-lg text-xs uppercase tracking-wider ${
                i === 1 ? "bg-gold text-midnight" : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </header>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className="glass rounded-2xl p-5">
              <div className="flex items-start justify-between">
                <Icon className="h-4 w-4 text-gold" strokeWidth={1.5} />
                <span className="text-[10px] text-emerald-400 inline-flex items-center gap-0.5">
                  <TrendingUp className="h-3 w-3" /> {k.delta}
                </span>
              </div>
              <p className="font-serif text-3xl mt-4">{k.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{k.label}</p>
            </div>
          );
        })}
      </section>

      <div className="grid lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-serif text-2xl">Receita mensal</h2>
              <p className="text-xs text-muted-foreground">Últimos 12 meses (AOA milhões)</p>
            </div>
            <span className="text-xs text-gold">+47% YoY</span>
          </div>
          <div className="h-56 flex items-end gap-2">
            {series.map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full rounded-md bg-gradient-to-t from-gold/70 to-gold/20 hover:from-gold hover:to-gold-soft transition-all"
                  style={{ height: `${v}%` }}
                />
                <span className="text-[10px] text-muted-foreground">
                  {["J","F","M","A","M","J","J","A","S","O","N","D"][i]}
                </span>
              </div>
            ))}
          </div>
        </section>

        <aside className="glass rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <MapPin className="h-4 w-4 text-gold" />
            <h3 className="font-serif text-xl">Top hubs</h3>
          </div>
          <div className="space-y-4">
            {[
              { name: "Maianga", v: 88 },
              { name: "Talatona", v: 73 },
              { name: "Viana", v: 65 },
              { name: "Benguela", v: 52 },
              { name: "Huambo", v: 41 },
            ].map((h) => (
              <div key={h.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span>{h.name}</span>
                  <span className="text-muted-foreground">{h.v}%</span>
                </div>
                <div className="h-1.5 bg-background/60 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-gold to-gold-soft" style={{ width: `${h.v}%` }} />
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>

      <section className="glass rounded-2xl p-6">
        <h2 className="font-serif text-2xl mb-5">Universidades parceiras</h2>
        <div className="divide-y divide-border/60">
          {universities.map((u, i) => (
            <div key={u.name} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
              <div className="flex items-center gap-4">
                <span className="text-xs text-muted-foreground tabular-nums w-6">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="text-sm font-medium">{u.name}</p>
                  <p className="text-xs text-muted-foreground">{u.students.toLocaleString("pt-PT")} alunos</p>
                </div>
              </div>
              <span className="text-xs text-emerald-400">{u.growth}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
