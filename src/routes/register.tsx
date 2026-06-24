import { createFileRoute, Link } from "@tanstack/react-router";
import { KalunduLogo } from "@/components/KalunduLogo";
import { ArrowRight, GraduationCap, Building2, Briefcase, BookOpen } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Criar conta · Kalundu" }] }),
  component: Register,
});

const roles = [
  { id: "student", icon: GraduationCap, label: "Estudante", desc: "Acede biblioteca, hubs e estágios" },
  { id: "professor", icon: BookOpen, label: "Professor", desc: "Publica fascículos e ganha por download" },
  { id: "university", icon: Building2, label: "Universidade", desc: "Digitaliza a secretaria académica" },
  { id: "company", icon: Briefcase, label: "Empresa", desc: "Publica vagas e estágios" },
] as const;

function Register() {
  const [role, setRole] = useState<string>("student");

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-3xl">
        <Link to="/"><KalunduLogo /></Link>

        <div className="mt-12 animate-fade-up">
          <h1 className="font-serif text-4xl md:text-5xl">Cria a tua <span className="italic text-gradient-gold">Kalundu</span>.</h1>
          <p className="mt-3 text-muted-foreground">Selecciona o teu perfil para começarmos.</p>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {roles.map((r) => {
            const Icon = r.icon;
            const active = role === r.id;
            return (
              <button
                key={r.id}
                onClick={() => setRole(r.id)}
                className={`text-left p-5 rounded-2xl border transition-all ${
                  active
                    ? "bg-gold/10 border-gold/50 shadow-glow"
                    : "glass border-border/60 hover:border-gold/30"
                }`}
              >
                <Icon className={`h-5 w-5 mb-3 ${active ? "text-gold" : "text-muted-foreground"}`} strokeWidth={1.5} />
                <p className="font-medium text-sm">{r.label}</p>
                <p className="mt-1 text-xs text-muted-foreground">{r.desc}</p>
              </button>
            );
          })}
        </div>

        <form className="mt-10 grid sm:grid-cols-2 gap-4" onSubmit={(e) => e.preventDefault()}>
          <Field label="Nome completo" placeholder="Nzinga Manuel" />
          <Field label="Email" type="email" placeholder="nzinga@uan.ao" />
          <Field label="Telefone" placeholder="+244 9XX XXX XXX" />
          <Field label="Província" placeholder="Luanda" />
          <Field label="Palavra-passe" type="password" placeholder="••••••••" />
          <Field label="Confirmar palavra-passe" type="password" placeholder="••••••••" />

          <label className="sm:col-span-2 flex items-start gap-2 text-xs text-muted-foreground mt-2">
            <input type="checkbox" className="mt-0.5 accent-gold" defaultChecked />
            Aceito os termos e a política de privacidade da Kalundu.
          </label>

          <Link
            to="/app"
            className="sm:col-span-2 inline-flex items-center justify-center gap-2 bg-gold text-midnight px-4 py-3 rounded-xl font-medium hover:bg-gold-soft transition-colors"
          >
            Criar conta <ArrowRight className="h-4 w-4" />
          </Link>
        </form>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Já tens conta? <Link to="/login" className="text-gold hover:underline">Entrar</Link>
        </p>
      </div>
    </div>
  );
}

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
      <input
        {...rest}
        className="mt-1.5 w-full px-3.5 py-2.5 rounded-lg bg-surface/60 border border-border/60 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30"
      />
    </label>
  );
}
