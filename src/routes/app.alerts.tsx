import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { alerts } from "@/lib/mock-data";
import { formatRelative } from "@/lib/format";
import { AlertTriangle, Bell, Mail, Slack, Webhook, Plus } from "lucide-react";

export const Route = createFileRoute("/app/alerts")({
  head: () => ({ meta: [{ title: "Alertas — DataFlow Manager" }] }),
  component: Alerts,
});

const channels = [
  { icon: Mail, name: "E-mail", count: 12 },
  { icon: Slack, name: "Slack", count: 7 },
  { icon: Webhook, name: "Webhook", count: 3 },
];

const types = [
  "Falha na execução",
  "Pipeline atrasado",
  "Volume abaixo do esperado",
  "Volume acima do esperado",
  "Erro de schema",
  "Aumento de linhas rejeitadas",
  "SLA violado",
];

function Alerts() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Alertas e observabilidade</h1>
          <p className="text-sm text-muted-foreground">
            Configure regras e canais de notificação.
          </p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> Nova regra</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {channels.map((c) => (
          <Card key={c.name}><CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                <c.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold">{c.name}</div>
                <div className="text-xs text-muted-foreground">{c.count} regras ativas</div>
              </div>
            </div>
          </CardContent></Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <Bell className="h-4 w-4" /> Alertas recentes
            </CardTitle>
            <Badge variant="outline">{alerts.filter((a) => !a.resolved).length} ativos</Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            {alerts.map((a) => (
              <div key={a.id} className="flex items-start gap-3 rounded-md border p-4 transition-smooth hover:bg-muted/40">
                <div
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${
                    a.severity === "critical"
                      ? "bg-destructive/10 text-destructive"
                      : a.severity === "warning"
                        ? "bg-warning/15 text-warning-foreground"
                        : "bg-info/10 text-info"
                  }`}
                >
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{a.pipeline}</span>
                    <Badge variant="outline" className="text-[10px]">{a.type.replaceAll("_", " ")}</Badge>
                    {a.resolved && <Badge variant="outline" className="border-success/30 bg-success/10 text-success text-[10px]">Resolvido</Badge>}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">{a.message}</div>
                  <div className="mt-1 text-[11px] text-muted-foreground">
                    {formatRelative(a.createdAt)} · canal: {a.channel}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Tipos de alerta disponíveis</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {types.map((t) => (
              <div key={t} className="rounded-md border p-2.5 text-sm hover:bg-muted/40">
                {t}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
