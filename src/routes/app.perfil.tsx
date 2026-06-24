import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, GraduationCap, Award, Calendar } from "lucide-react";

export const Route = createFileRoute("/app/perfil")({
  head: () => ({ meta: [{ title: "Perfil · Kalundu" }] }),
  component: Perfil,
});

function Perfil() {
  return (
    <div className="p-6 lg:p-10 animate-fade-up">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="glass-strong rounded-3xl overflow-hidden">
          <div className="h-40 bg-gradient-to-br from-gold/30 via-surface-elevated to-primary/20 relative">
            <div className="absolute inset-0 opacity-40" style={{
              backgroundImage: "radial-gradient(circle at 30% 50%, var(--gold) 0%, transparent 50%)"
            }} />
          </div>
          <div className="px-8 pb-8 -mt-12 relative">
            <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-gold to-gold-soft text-midnight flex items-center justify-center font-serif text-4xl shadow-elevated border-4 border-background">
              NM
            </div>
            <div className="mt-4 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <h1 className="font-serif text-4xl">Nzinga Manuel</h1>
                <p className="text-muted-foreground mt-1">Direito · 4º semestre · Universidade Agostinho Neto</p>
              </div>
              <button className="bg-gold text-midnight px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gold-soft transition-colors">
                Editar perfil
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="glass rounded-2xl p-6 md:col-span-2 space-y-4">
            <h2 className="font-serif text-xl">Informações</h2>
            <Info icon={Mail} label="Email" value="nzinga.manuel@uan.ao" />
            <Info icon={Phone} label="Telefone" value="+244 923 456 789" />
            <Info icon={MapPin} label="Província" value="Luanda · Maianga" />
            <Info icon={GraduationCap} label="Curso" value="Direito" />
            <Info icon={Calendar} label="Matrícula" value="Desde Setembro 2023" />
          </div>

          <div className="glass rounded-2xl p-6 space-y-5">
            <h2 className="font-serif text-xl">Conquistas</h2>
            {[
              { t: "Top 10% da turma", s: "Semestre 2025/1" },
              { t: "5 candidaturas feitas", s: "Este mês" },
              { t: "Frequentador assíduo", s: "Hub Maianga" },
            ].map((a) => (
              <div key={a.t} className="flex gap-3">
                <Award className="h-4 w-4 text-gold mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm">{a.t}</p>
                  <p className="text-xs text-muted-foreground">{a.s}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4 py-2 border-b border-border/40 last:border-0">
      <Icon className="h-4 w-4 text-gold shrink-0" strokeWidth={1.5} />
      <span className="text-xs uppercase tracking-wider text-muted-foreground w-24">{label}</span>
      <span className="text-sm text-foreground flex-1">{value}</span>
    </div>
  );
}
