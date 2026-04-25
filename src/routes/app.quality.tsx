import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { qualityMetrics } from "@/lib/mock-data";
import { CheckCircle2, AlertTriangle, Plus } from "lucide-react";

export const Route = createFileRoute("/app/quality")({
  head: () => ({ meta: [{ title: "Qualidade — DataFlow Manager" }] }),
  component: Quality,
});

function Quality() {
  const slaOk = qualityMetrics.filter((q) => q.slaCompliant).length;
  const avgCompleteness = (
    qualityMetrics.reduce((s, q) => s + q.completeness, 0) / qualityMetrics.length
  ).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Qualidade dos dados</h1>
          <p className="text-sm text-muted-foreground">
            Métricas de completude, freshness e conformidade por pipeline.
          </p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> Nova regra</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card><CardContent className="p-5">
          <div className="text-xs uppercase tracking-wide text-muted-foreground">SLAs cumpridos</div>
          <div className="mt-2 text-2xl font-semibold">{slaOk}/{qualityMetrics.length}</div>
          <Progress value={(slaOk / qualityMetrics.length) * 100} className="mt-3" />
        </CardContent></Card>
        <Card><CardContent className="p-5">
          <div className="text-xs uppercase tracking-wide text-muted-foreground">Completude média</div>
          <div className="mt-2 text-2xl font-semibold">{avgCompleteness}%</div>
          <Progress value={Number(avgCompleteness)} className="mt-3" />
        </CardContent></Card>
        <Card><CardContent className="p-5">
          <div className="text-xs uppercase tracking-wide text-muted-foreground">Regras configuradas</div>
          <div className="mt-2 text-2xl font-semibold">24</div>
          <div className="mt-3 text-xs text-muted-foreground">Em 8 pipelines monitorados</div>
        </CardContent></Card>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Métricas por pipeline</CardTitle></CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pipeline</TableHead>
                <TableHead className="text-right">Completude</TableHead>
                <TableHead className="text-right">Freshness</TableHead>
                <TableHead className="text-right">Duplicidade</TableHead>
                <TableHead className="text-right">Rejeitadas</TableHead>
                <TableHead className="text-right">Variação</TableHead>
                <TableHead>SLA</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {qualityMetrics.map((q) => (
                <TableRow key={q.pipelineId}>
                  <TableCell className="font-medium">{q.pipelineName}</TableCell>
                  <TableCell className="text-right tabular-nums">{q.completeness}%</TableCell>
                  <TableCell className="text-right tabular-nums">{q.freshnessMinutes} min</TableCell>
                  <TableCell className="text-right tabular-nums">{q.duplicates}</TableCell>
                  <TableCell className="text-right tabular-nums">{q.rejectedRows}</TableCell>
                  <TableCell className={`text-right tabular-nums ${q.volumeVariation < 0 ? "text-destructive" : "text-success"}`}>
                    {q.volumeVariation > 0 ? "+" : ""}{q.volumeVariation}%
                  </TableCell>
                  <TableCell>
                    {q.slaCompliant ? (
                      <Badge variant="outline" className="gap-1.5 border-success/30 bg-success/10 text-success">
                        <CheckCircle2 className="h-3 w-3" /> OK
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="gap-1.5 border-destructive/30 bg-destructive/10 text-destructive">
                        <AlertTriangle className="h-3 w-3" /> Violado
                      </Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-base">Regras de qualidade configuráveis</CardTitle></CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Campo obrigatório (NOT NULL)",
              "Tipo esperado",
              "Valor mínimo / máximo",
              "Unicidade",
              "Quantidade mínima de linhas",
              "Freshness máxima permitida",
              "Validação por expressão SQL",
            ].map((r) => (
              <div key={r} className="rounded-md border bg-card p-3 text-sm">
                <div className="font-medium">{r}</div>
                <div className="mt-1 text-xs text-muted-foreground">Aplicável a qualquer pipeline</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
