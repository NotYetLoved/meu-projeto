import { createFileRoute, Link } from "@tanstack/react-router";
import { KalunduLogo } from "@/components/KalunduLogo";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Entrar · Kalundu" }] }),
  component: Login,
});

function Login() {
  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex flex-1 relative items-end p-12 bg-surface/40 border-r border-border/60">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-primary/10" />
        <div className="relative max-w-md animate-fade-up">
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-4">Kalundu</p>
          <h1 className="font-serif text-5xl leading-tight">
            Bem-vindo de <span className="italic text-gradient-gold">volta</span>.
          </h1>
          <p className="mt-4 text-muted-foreground">
            Tua biblioteca, secretaria e hubs continuam à tua espera.
          </p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm animate-fade-up">
          <Link to="/"><KalunduLogo /></Link>
          <h2 className="mt-10 font-serif text-3xl">Entrar</h2>
          <p className="mt-1 text-sm text-muted-foreground">Acede ao teu painel acadêmico.</p>

          <form className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <Field label="Email" type="email" placeholder="nzinga@uan.ao" />
            <Field label="Palavra-passe" type="password" placeholder="••••••••" />

            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-gold" /> Lembrar-me
              </label>
              <a href="#" className="hover:text-gold">Esqueci a senha</a>
            </div>

            <Link
              to="/app"
              className="mt-2 w-full inline-flex items-center justify-center gap-2 bg-gold text-midnight px-4 py-3 rounded-xl font-medium hover:bg-gold-soft transition-colors"
            >
              Entrar <ArrowRight className="h-4 w-4" />
            </Link>
          </form>

          <div className="my-6 gold-divider" />

          <button className="w-full glass px-4 py-3 rounded-xl text-sm hover:border-gold/30 transition-colors">
            Continuar com Google
          </button>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Ainda não tens conta? <Link to="/register" className="text-gold hover:underline">Criar conta</Link>
          </p>
        </div>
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
