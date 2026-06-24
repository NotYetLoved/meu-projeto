import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, MapPin, Clock, Sparkles, Filter } from "lucide-react";

export const Route = createFileRoute("/app/estagios")({
  head: () => ({ meta: [{ title: "Estágios · Kalundu" }] }),
  component: Estagios,
});

const jobs = [
  { co: "Banco BAI", logo: "BA", role: "Estágio em Direito Bancário", city: "Luanda", type: "Estágio", match: 94, when: "Há 2 dias" },
  { co: "Sonangol", logo: "SO", role: "Trainee de Compliance", city: "Luanda", type: "Estágio", match: 87, when: "Há 3 dias" },
  { co: "Unitel", logo: "UN", role: "Júnior em Contratos", city: "Luanda", type: "Júnior", match: 81, when: "Há 5 dias" },
  { co: "Endiama", logo: "EN", role: "Estágio em Auditoria", city: "Saurimo", type: "Estágio", match: 76, when: "Há 1 semana" },
  { co: "Refriango", logo: "RF", role: "Estágio em Marketing Jurídico", city: "Luanda", type: "Estágio", match: 71, when: "Há 1 semana" },
  { co: "Ministério da Justiça", logo: "MJ", role: "Voluntariado Jurídico", city: "Luanda", type: "Voluntário", match: 90, when: "Há 4 dias" },
];

function Estagios() {
  return (
    <div className="p-6 lg:p-10 space-y-8 animate-fade-up">
      <header>
        <p className="text-xs uppercase tracking-[0.25em] text-gold">Estágios & vagas</p>
        <h1 className="font-serif text-4xl md:text-5xl mt-1">O teu próximo passo.</h1>
        <p className="text-muted-foreground mt-1">Match inteligente entre o teu perfil e oportunidades reais.</p>
      </header>

      <div className="glass-strong rounded-2xl p-6 flex flex-col md:flex-row md:items-center gap-4">
        <Sparkles className="h-5 w-5 text-gold shrink-0" />
        <div className="flex-1">
          <p className="font-medium">CV inteligente pronto</p>
          <p className="text-xs text-muted-foreground">Gerado a partir do teu perfil académico — candidata-te com 1 clique.</p>
        </div>
        <button className="bg-gold text-midnight px-4 py-2 rounded-lg text-sm font-medium hover:bg-gold-soft transition-colors">
          Ver meu CV
        </button>
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        <Filter className="h-4 w-4 text-muted-foreground mr-1" />
        {["Direito", "Luanda", "Estágio", "Remoto", "Júnior"].map((f) => (
          <span key={f} className="glass text-xs px-3 py-1.5 rounded-full text-muted-foreground hover:text-foreground cursor-pointer">{f}</span>
        ))}
      </div>

      <section className="grid md:grid-cols-2 gap-5">
        {jobs.map((j, i) => (
          <article
            key={j.role}
            className="group glass rounded-2xl p-6 hover-lift animate-fade-up"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-gold to-gold-soft text-midnight flex items-center justify-center font-serif text-lg shrink-0">
                {j.logo}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">{j.co}</p>
                    <h3 className="font-serif text-xl text-foreground mt-0.5 truncate">{j.role}</h3>
                  </div>
                  <span className="shrink-0 text-[11px] px-2 py-1 rounded-md bg-gold/15 text-gold border border-gold/20">
                    {j.match}% match
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {j.city}</span>
                  <span className="inline-flex items-center gap-1"><Briefcase className="h-3 w-3" /> {j.type}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {j.when}</span>
                </div>
                <div className="mt-4 flex gap-2">
                  <button className="flex-1 bg-gold text-midnight rounded-lg py-2 text-sm font-medium hover:bg-gold-soft transition-colors">
                    Candidatar com 1 clique
                  </button>
                  <button className="glass rounded-lg px-3 text-xs hover:border-gold/30 transition-colors">
                    Detalhes
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
