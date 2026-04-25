import { createFileRoute, Link } from "@tanstack/react-router";
import { Workflow, ArrowRight, GitBranch, ShieldCheck, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DataFlow Manager — Gestão de pipelines de ingestão de dados" },
      {
        name: "description",
        content:
          "Plataforma SaaS para configurar conectores, monitorar pipelines de ingestão e garantir qualidade dos dados em tempo real.",
      },
      { property: "og:title", content: "DataFlow Manager" },
      {
        property: "og:description",
        content:
          "Configure conectores, monitore execuções e governe a qualidade dos dados em uma única plataforma.",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/60">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-primary shadow-glow">
              <Workflow className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">DataFlow</div>
              <div className="text-[11px] text-muted-foreground">Manager</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost">Entrar</Button>
            </Link>
            <Link to="/signup">
              <Button>Começar grátis</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-95" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,oklch(0.7_0.18_240/0.35),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Novo · Suporte a CDC nativo para PostgreSQL e MongoDB
          </div>
          <h1 className="mx-auto mt-6 max-w-3xl text-5xl font-bold leading-tight tracking-tight text-white">
            Toda a sua ingestão de dados,{" "}
            <span className="bg-gradient-to-r from-primary-glow to-white bg-clip-text text-transparent">
              em um único lugar
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">
            Conecte qualquer fonte, configure pipelines em minutos e monitore qualidade,
            execuções e SLAs com observabilidade completa.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link to="/app">
              <Button size="lg" className="gap-2 shadow-elegant">
                Acessar workspace <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/signup">
              <Button size="lg" variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10">
                Criar conta
              </Button>
            </Link>
          </div>

          <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { icon: GitBranch, label: "13+ conectores", desc: "Postgres, BigQuery, Kafka, S3 e mais" },
              { icon: Activity, label: "Observabilidade real-time", desc: "Métricas, logs e alertas integrados" },
              { icon: ShieldCheck, label: "Qualidade de dados", desc: "Regras, validações e SLAs por pipeline" },
            ].map((f) => (
              <div
                key={f.label}
                className="rounded-xl border border-white/10 bg-white/5 p-5 text-left backdrop-blur transition-smooth hover:bg-white/10"
              >
                <f.icon className="h-5 w-5 text-primary-glow" />
                <div className="mt-3 text-sm font-semibold text-white">{f.label}</div>
                <div className="mt-1 text-xs text-white/60">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
