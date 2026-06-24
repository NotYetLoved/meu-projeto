import { createFileRoute } from "@tanstack/react-router";
import { FileText, QrCode, CheckCircle2, Clock, Plus, Download } from "lucide-react";

export const Route = createFileRoute("/app/secretaria")({
  head: () => ({ meta: [{ title: "Secretaria · Kalundu" }] }),
  component: Secretaria,
});

const services = [
  { title: "Declaração de matrícula", desc: "Documento oficial assinado digitalmente", time: "24h" },
  { title: "Histórico académico", desc: "Notas de todos os semestres concluídos", time: "48h" },
  { title: "Justificativa de falta", desc: "Submete atestado e justifica ausências", time: "72h" },
  { title: "Certidão de conclusão", desc: "Para alunos finalistas do semestre", time: "5 dias" },
];

const requests = [
  { id: "#DOC-2031", type: "Declaração de matrícula", status: "Aprovado", date: "23 Mai" },
  { id: "#DOC-2029", type: "Histórico académico", status: "Em análise", date: "21 Mai" },
  { id: "#DOC-2014", type: "Justificativa de falta", status: "Aprovado", date: "12 Mai" },
  { id: "#DOC-1998", type: "Declaração de matrícula", status: "Recusado", date: "04 Mai" },
];

function Secretaria() {
  return (
    <div className="p-6 lg:p-10 space-y-8 animate-fade-up">
      <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-gold">Secretaria virtual</p>
          <h1 className="font-serif text-4xl md:text-5xl mt-1">Documentos académicos</h1>
          <p className="text-muted-foreground mt-1">Sem filas. Tudo com assinatura e QR de validação.</p>
        </div>
        <button className="inline-flex items-center gap-2 bg-gold text-midnight px-5 py-2.5 rounded-xl text-sm font-medium hover-lift">
          <Plus className="h-4 w-4" /> Nova solicitação
        </button>
      </header>

      <section>
        <h2 className="font-serif text-2xl mb-4">Serviços disponíveis</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s) => (
            <button key={s.title} className="text-left glass rounded-2xl p-5 hover-lift group">
              <FileText className="h-5 w-5 text-gold mb-4" strokeWidth={1.5} />
              <p className="font-medium text-foreground">{s.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.desc}</p>
              <p className="text-[10px] uppercase tracking-wider text-gold mt-4">Entrega · {s.time}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass rounded-2xl p-6">
          <h2 className="font-serif text-2xl mb-5">Minhas solicitações</h2>
          <div className="divide-y divide-border/60">
            {requests.map((r) => (
              <div key={r.id} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium text-foreground">{r.type}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{r.id} · {r.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusPill status={r.status} />
                  {r.status === "Aprovado" && (
                    <button className="p-2 rounded-lg hover:bg-surface/60">
                      <Download className="h-4 w-4 text-muted-foreground" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="glass-strong rounded-2xl p-6 text-center">
          <div className="mx-auto h-32 w-32 rounded-2xl bg-ivory flex items-center justify-center mb-4">
            <QrCode className="h-20 w-20 text-midnight" strokeWidth={1.2} />
          </div>
          <h3 className="font-serif text-xl">Validar documento</h3>
          <p className="text-xs text-muted-foreground mt-2">
            Qualquer pessoa pode escanear o QR de um documento Kalundu para verificar autenticidade.
          </p>
          <button className="mt-4 w-full glass rounded-lg py-2 text-xs hover:border-gold/30 transition-colors">
            Abrir verificador
          </button>
        </aside>
      </section>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const map: Record<string, { icon: typeof CheckCircle2; cls: string }> = {
    Aprovado: { icon: CheckCircle2, cls: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20" },
    "Em análise": { icon: Clock, cls: "text-gold bg-gold/10 border-gold/20" },
    Recusado: { icon: Clock, cls: "text-rose-400 bg-rose-400/10 border-rose-400/20" },
  };
  const cfg = map[status] ?? map.Aprovado;
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full border ${cfg.cls}`}>
      <Icon className="h-3 w-3" /> {status}
    </span>
  );
}
