import { createFileRoute } from "@tanstack/react-router";
import { Scale, FileSignature, MessageSquare, Calendar, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/app/juridico")({
  head: () => ({ meta: [{ title: "Jurídico · Kalundu" }] }),
  component: Juridico,
});

const contracts = [
  { title: "Contrato de estágio", desc: "Modelo conforme legislação laboral angolana", time: "2 min" },
  { title: "Contrato freelancer", desc: "Para prestação de serviços pontuais", time: "3 min" },
  { title: "Contrato de arrendamento", desc: "Modelo para quarto ou apartamento", time: "4 min" },
  { title: "Termo de confidencialidade", desc: "NDA simples para projetos académicos", time: "1 min" },
];

const consults = [
  { name: "Dra. Esperança João", area: "Direito Laboral", time: "Hoje · 16:00" },
  { name: "Dr. Carlos Mendes", area: "Direito Civil", time: "Amanhã · 10:00" },
  { name: "Dra. Natália Santos", area: "Propriedade Intelectual", time: "Sex · 14:00" },
];

function Juridico() {
  return (
    <div className="p-6 lg:p-10 space-y-8 animate-fade-up">
      <header>
        <p className="text-xs uppercase tracking-[0.25em] text-gold">Clínica jurídica</p>
        <h1 className="font-serif text-4xl md:text-5xl mt-1">Direito ao teu alcance.</h1>
        <p className="text-muted-foreground mt-1">Contratos automáticos e atendimento jurídico para estudantes.</p>
      </header>

      <div className="grid lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 glass rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <FileSignature className="h-5 w-5 text-gold" />
            <h2 className="font-serif text-2xl">Geradores de contrato</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {contracts.map((c) => (
              <button key={c.title} className="text-left glass rounded-xl p-5 hover-lift group">
                <Scale className="h-5 w-5 text-gold mb-3" strokeWidth={1.5} />
                <p className="font-medium text-foreground">{c.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{c.desc}</p>
                <div className="mt-4 flex items-center justify-between text-[11px]">
                  <span className="text-gold uppercase tracking-wider">{c.time}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </button>
            ))}
          </div>
        </section>

        <aside className="space-y-6">
          <div className="glass-strong rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="h-5 w-5 text-gold" />
              <h3 className="font-serif text-xl">Próximos atendimentos</h3>
            </div>
            <div className="space-y-3">
              {consults.map((c) => (
                <div key={c.name} className="p-3 rounded-lg bg-surface/40 border border-border/60">
                  <p className="text-sm font-medium">{c.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{c.area}</p>
                  <p className="text-[11px] text-gold mt-2">{c.time}</p>
                </div>
              ))}
            </div>
            <button className="mt-4 w-full bg-gold text-midnight rounded-lg py-2 text-sm font-medium hover:bg-gold-soft transition-colors">
              Agendar consulta
            </button>
          </div>

          <div className="glass rounded-2xl p-6">
            <MessageSquare className="h-5 w-5 text-gold mb-3" />
            <h3 className="font-serif text-xl">Chat jurídico</h3>
            <p className="text-xs text-muted-foreground mt-2">
              Tira dúvidas pontuais com a equipa de juristas voluntários da Kalundu.
            </p>
            <button className="mt-4 w-full glass rounded-lg py-2 text-xs hover:border-gold/30 transition-colors">
              Iniciar conversa
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
