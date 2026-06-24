import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BookOpen, Clock, Download, MapPin, Briefcase, TrendingUp, ArrowUpRight,
} from "lucide-react";

export const Route = createFileRoute("/app/")({
  head: () => ({ meta: [{ title: "Dashboard · Kalundu" }] }),
  component: Dashboard,
});

const stats = [
  { label: "Horas de estudo", value: "47h", delta: "+12%", icon: Clock },
  { label: "Downloads", value: "23", delta: "+4", icon: Download },
  { label: "Presença no Hub", value: "9 dias", delta: "este mês", icon: MapPin },
  { label: "Vagas recomendadas", value: "12", delta: "novas", icon: Briefcase },
];

const courses = [
  { name: "Direito Constitucional", prof: "Dra. Marta Sebastião", progress: 72, color: "from-gold/30 to-gold/5" },
  { name: "Direito Civil II", prof: "Dr. Paulo Bento", progress: 54, color: "from-blue-400/30 to-blue-400/5" },
  { name: "Economia Política", prof: "Dr. André Kapuka", progress: 88, color: "from-emerald-400/30 to-emerald-400/5" },
  { name: "Metodologia Científica", prof: "Dra. Ana Tavares", progress: 31, color: "from-purple-400/30 to-purple-400/5" },
];

const recommendedJobs = [
  { co: "Banco BAI", role: "Estágio · Direito Bancário", match: 94 },
  { co: "Sonangol", role: "Estágio · Compliance", match: 87 },
  { co: "Unitel", role: "Júnior · Contratos", match: 81 },
];

function Dashboard() {
  return (
    <div className="p-6 lg:p-10 space-y-8 animate-fade-up">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-gold">Bom dia</p>
          <h1 className="font-serif text-4xl md:text-5xl mt-1">Olá, Nzinga.</h1>
          <p className="text-muted-foreground mt-1">Direito · 4º semestre · Universidade Agostinho Neto</p>
        </div>
        <div className="glass rounded-xl px-4 py-3 text-sm">
          <p className="text-xs text-muted-foreground">Próxima entrega</p>
          <p className="text-foreground mt-0.5">Trabalho de Civil II · <span className="text-gold">3 dias</span></p>
        </div>
      </header>

      {/* Stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="glass rounded-2xl p-5 hover-lift">
              <div className="flex items-start justify-between">
                <Icon className="h-4 w-4 text-gold" strokeWidth={1.5} />
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.delta}</span>
              </div>
              <p className="font-serif text-3xl mt-4">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </div>
          );
        })}
      </section>

      {/* Courses + Sidebar */}
      <div className="grid lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 glass rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-serif text-2xl">Minhas disciplinas</h2>
            <Link to="/app/biblioteca" className="text-xs text-gold hover:underline inline-flex items-center gap-1">
              Ver biblioteca <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {courses.map((c) => (
              <div key={c.name} className={`relative rounded-xl p-4 bg-gradient-to-r ${c.color} border border-border/60 overflow-hidden`}>
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-medium text-foreground truncate">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.prof}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-serif text-xl text-gold">{c.progress}%</p>
                  </div>
                </div>
                <div className="mt-3 h-1 rounded-full bg-background/40 overflow-hidden">
                  <div className="h-full bg-gold rounded-full transition-all" style={{ width: `${c.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="space-y-6">
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-xl">Vagas para ti</h3>
              <Briefcase className="h-4 w-4 text-gold" />
            </div>
            <div className="space-y-3">
              {recommendedJobs.map((j) => (
                <Link to="/app/estagios" key={j.co} className="block p-3 rounded-lg hover:bg-surface/60 transition-colors">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{j.co}</p>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-gold/15 text-gold">{j.match}%</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{j.role}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="glass-strong rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-gold/20 blur-2xl" />
            <BookOpen className="h-5 w-5 text-gold" />
            <h3 className="font-serif text-xl mt-3">Assistente IA</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Resume um PDF, gera flashcards ou pede um plano de estudo.
            </p>
            <button className="mt-4 w-full bg-gold text-midnight rounded-lg py-2 text-sm font-medium hover:bg-gold-soft transition-colors">
              Abrir assistente
            </button>
          </div>
        </aside>
      </div>

      {/* Activity */}
      <section className="glass rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-serif text-2xl">Atividade da semana</h2>
          <TrendingUp className="h-4 w-4 text-gold" />
        </div>
        <div className="grid grid-cols-7 gap-2 h-32">
          {[40, 65, 30, 80, 55, 90, 45].map((v, i) => (
            <div key={i} className="flex flex-col justify-end gap-1">
              <div
                className="rounded-md bg-gradient-to-t from-gold/60 to-gold/20 transition-all hover:from-gold hover:to-gold-soft"
                style={{ height: `${v}%` }}
              />
              <span className="text-[10px] text-center text-muted-foreground">
                {["S", "T", "Q", "Q", "S", "S", "D"][i]}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
