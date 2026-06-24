import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Download, Star, Search, Heart } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/app/biblioteca")({
  head: () => ({ meta: [{ title: "Biblioteca · Kalundu" }] }),
  component: Biblioteca,
});

const categories = ["Tudo", "Direito", "Economia", "Engenharia", "Medicina", "Letras"];

const books = [
  { title: "Manual de Direito Constitucional Angolano", prof: "Dra. Marta Sebastião", course: "Direito", rating: 4.8, downloads: 1240, color: "from-gold/40 to-gold/10" },
  { title: "Fundamentos de Economia Política", prof: "Dr. André Kapuka", course: "Economia", rating: 4.6, downloads: 890, color: "from-emerald-400/40 to-emerald-400/10" },
  { title: "Cálculo I — Volume Único", prof: "Dr. Joaquim Tavares", course: "Engenharia", rating: 4.7, downloads: 2103, color: "from-blue-400/40 to-blue-400/10" },
  { title: "Anatomia Humana Sistêmica", prof: "Dra. Helena Lopes", course: "Medicina", rating: 4.9, downloads: 1672, color: "from-rose-400/40 to-rose-400/10" },
  { title: "Direito Civil — Obrigações", prof: "Dr. Paulo Bento", course: "Direito", rating: 4.5, downloads: 745, color: "from-purple-400/40 to-purple-400/10" },
  { title: "Metodologia da Investigação Científica", prof: "Dra. Ana Tavares", course: "Geral", rating: 4.4, downloads: 980, color: "from-cyan-400/40 to-cyan-400/10" },
  { title: "Macroeconomia Aplicada", prof: "Dr. Manuel Domingos", course: "Economia", rating: 4.6, downloads: 612, color: "from-amber-400/40 to-amber-400/10" },
  { title: "Mecânica dos Fluidos", prof: "Dra. Sofia Mendes", course: "Engenharia", rating: 4.3, downloads: 421, color: "from-teal-400/40 to-teal-400/10" },
];

function Biblioteca() {
  const [active, setActive] = useState("Tudo");

  return (
    <div className="p-6 lg:p-10 space-y-8 animate-fade-up">
      <header>
        <p className="text-xs uppercase tracking-[0.25em] text-gold">Biblioteca</p>
        <h1 className="font-serif text-4xl md:text-5xl mt-1">Fascículos & PDFs</h1>
        <p className="text-muted-foreground mt-1">Lê online, baixa offline, favorita o que precisas.</p>
      </header>

      <div className="flex flex-col md:flex-row gap-4 md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Buscar por título, professor ou disciplina..."
            className="w-full pl-10 pr-4 py-3 rounded-xl glass border-border/60 focus:border-gold/40 focus:outline-none text-sm"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-4 py-2 rounded-lg text-xs uppercase tracking-wider whitespace-nowrap transition-all ${
                active === c
                  ? "bg-gold text-midnight"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Featured */}
      <section className="relative overflow-hidden rounded-3xl glass-strong p-8 md:p-12">
        <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />
        <p className="text-xs uppercase tracking-[0.25em] text-gold">Em destaque</p>
        <h2 className="font-serif text-3xl md:text-5xl mt-3 max-w-2xl">
          Coletânea jurídica <span className="italic text-gradient-gold">2025</span>
        </h2>
        <p className="text-muted-foreground mt-3 max-w-xl">
          As 12 obras mais consultadas pelos estudantes de Direito da UAN, ISPRA e UCAN — agora num só pacote.
        </p>
        <button className="mt-6 inline-flex items-center gap-2 bg-gold text-midnight px-5 py-2.5 rounded-xl text-sm font-medium hover-lift">
          <Download className="h-4 w-4" /> Baixar coletânea
        </button>
      </section>

      {/* Grid */}
      <section>
        <h3 className="font-serif text-2xl mb-5">Recomendados para ti</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {books.map((b, i) => (
            <article
              key={b.title}
              className="group glass rounded-2xl overflow-hidden hover-lift animate-fade-up"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <div className={`relative aspect-[3/4] bg-gradient-to-br ${b.color} p-5 flex flex-col justify-between`}>
                <div className="flex justify-between items-start">
                  <BookOpen className="h-5 w-5 text-foreground/70" strokeWidth={1.5} />
                  <button className="h-7 w-7 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Heart className="h-3 w-3" />
                  </button>
                </div>
                <div>
                  <p className="font-serif text-lg leading-tight text-foreground">{b.title}</p>
                  <p className="text-[10px] uppercase tracking-wider text-foreground/60 mt-2">{b.course}</p>
                </div>
              </div>
              <div className="p-4">
                <p className="text-xs text-muted-foreground truncate">{b.prof}</p>
                <div className="flex items-center justify-between mt-2 text-xs">
                  <span className="inline-flex items-center gap-1 text-gold">
                    <Star className="h-3 w-3 fill-gold" /> {b.rating}
                  </span>
                  <span className="inline-flex items-center gap-1 text-muted-foreground">
                    <Download className="h-3 w-3" /> {b.downloads}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
