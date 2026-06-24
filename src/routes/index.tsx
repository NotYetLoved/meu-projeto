import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  FileText,
  Briefcase,
  MapPin,
  Scale,
  Sparkles,
  GraduationCap,
  Building2,
} from "lucide-react";
import { KalunduLogo } from "@/components/KalunduLogo";
import heroImage from "@/assets/hero-kalundu.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kalundu — A Universidade no Bolso" },
      {
        name: "description",
        content:
          "Biblioteca, secretaria, estágios, hubs e jurídico estudantil em uma única plataforma para universitários de Angola.",
      },
      { property: "og:title", content: "Kalundu — A Universidade no Bolso" },
      {
        property: "og:description",
        content: "O futuro da universidade africana, em uma única plataforma.",
      },
    ],
  }),
  component: Landing,
});

const modules = [
  { icon: BookOpen, title: "Biblioteca digital", desc: "Fascículos, PDFs e leitura offline organizados por disciplina." },
  { icon: FileText, title: "Secretaria virtual", desc: "Declarações, históricos e justificativas com assinatura digital." },
  { icon: Briefcase, title: "Mapa de estágios", desc: "Match inteligente entre alunos e empresas parceiras." },
  { icon: MapPin, title: "Hubs físicos", desc: "Reserva de lugares, check-in por QR e controle de lotação." },
  { icon: Scale, title: "Clínica jurídica", desc: "Contratos automáticos e atendimento jurídico estudantil." },
  { icon: Sparkles, title: "IA acadêmica", desc: "Resumos de PDFs, flashcards e recomendações personalizadas." },
];

const stats = [
  { value: "12.4k", label: "Estudantes ativos" },
  { value: "38", label: "Universidades parceiras" },
  { value: "210+", label: "Empresas conectadas" },
  { value: "9", label: "Hubs em Luanda" },
];

function Landing() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between glass-strong mt-4 rounded-2xl mx-4 lg:mx-auto lg:max-w-6xl">
          <KalunduLogo />
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#modulos" className="hover:text-foreground transition-colors">Módulos</a>
            <a href="#impacto" className="hover:text-foreground transition-colors">Impacto</a>
            <a href="#parceiros" className="hover:text-foreground transition-colors">Parceiros</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="hidden sm:inline-flex text-sm text-muted-foreground hover:text-foreground px-3 py-2"
            >
              Entrar
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-1.5 text-sm bg-gold text-midnight px-4 py-2 rounded-lg font-medium hover:bg-gold-soft transition-colors"
            >
              Começar <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-40 pb-24 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-surface-elevated/40 blur-3xl" />
        </div>

        <div className="mx-auto max-w-6xl text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold mb-6">
            <span className="h-px w-8 bg-gold/60" />
            Made in Angola
            <span className="h-px w-8 bg-gold/60" />
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-foreground">
            A universidade
            <br />
            <span className="text-gradient-gold italic">no seu bolso.</span>
          </h1>
          <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Kalundu reúne biblioteca, secretaria, estágios, hubs de estudo e clínica jurídica
            em uma plataforma feita para o estudante angolano.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/app"
              className="group inline-flex items-center gap-2 bg-gold text-midnight px-6 py-3.5 rounded-xl font-medium hover-lift"
            >
              Explorar o painel
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 glass text-foreground px-6 py-3.5 rounded-xl hover:border-gold/30 transition-colors"
            >
              Criar conta grátis
            </Link>
          </div>
        </div>

        {/* Hero image */}
        <div className="mt-20 mx-auto max-w-6xl animate-fade-in">
          <div className="relative rounded-3xl overflow-hidden glass-strong p-2 shadow-elevated">
            <img
              src={heroImage}
              alt="Estudantes angolanos em um hub Kalundu"
              width={1600}
              height={1100}
              className="w-full h-auto rounded-2xl"
            />
            <div className="absolute inset-2 rounded-2xl ring-1 ring-gold/10 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="impacto" className="px-6 py-20">
        <div className="mx-auto max-w-6xl grid grid-cols-2 md:grid-cols-4 gap-px bg-border/40 rounded-2xl overflow-hidden glass">
          {stats.map((s) => (
            <div key={s.label} className="bg-background/40 p-8 text-center">
              <p className="font-serif text-4xl md:text-5xl text-gradient-gold">{s.value}</p>
              <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Modules */}
      <section id="modulos" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.25em] text-gold mb-4">Plataforma</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              Seis módulos. <span className="italic text-gradient-gold">Uma experiência.</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Tudo que um universitário precisa, costurado num único fluxo. Sem fricção,
              sem dezenas de plataformas.
            </p>
          </div>

          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {modules.map((m, i) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.title}
                  className="group glass rounded-2xl p-7 hover-lift animate-fade-up"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="h-11 w-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold mb-5 group-hover:bg-gold group-hover:text-midnight transition-colors">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl text-foreground mb-2">{m.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* For who */}
      <section id="parceiros" className="px-6 py-24">
        <div className="mx-auto max-w-6xl grid md:grid-cols-3 gap-5">
          {[
            { icon: GraduationCap, title: "Para estudantes", desc: "Estude, candidate-se e reserve seu lugar no hub mais próximo." },
            { icon: Building2, title: "Para universidades", desc: "Digitalize a secretaria, distribua fascículos e acompanhe métricas." },
            { icon: Briefcase, title: "Para empresas", desc: "Publique vagas e encontre talento universitário com match inteligente." },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="glass-strong rounded-2xl p-8 hover-lift">
                <Icon className="h-6 w-6 text-gold mb-5" strokeWidth={1.5} />
                <h3 className="font-serif text-2xl mb-2">{card.title}</h3>
                <p className="text-sm text-muted-foreground">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl glass-strong rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 -z-10 opacity-50">
            <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl">
            O futuro da universidade <span className="italic text-gradient-gold">africana</span> começa aqui.
          </h2>
          <p className="mt-5 text-muted-foreground max-w-xl mx-auto">
            Junta-te aos milhares de estudantes que já levam Kalundu no bolso todos os dias.
          </p>
          <Link
            to="/register"
            className="mt-10 inline-flex items-center gap-2 bg-gold text-midnight px-7 py-3.5 rounded-xl font-medium hover-lift"
          >
            Quero o meu acesso <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <footer className="px-6 py-12 border-t border-border/40">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
          <KalunduLogo />
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Kalundu · A universidade no bolso · Luanda, Angola
          </p>
        </div>
      </footer>
    </div>
  );
}
