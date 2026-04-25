import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatusBadge } from "@/components/StatusBadge";
import { executions, ingestion30d, pipelines } from "@/lib/mock-data";
import { formatNumber, formatRelative } from "@/lib/format";

export const Route = createFileRoute("/app/pipelines/$id")({
  loader: ({ params }) => {
    const p = pipelines.find((x) => x.id === params.id);
    if (!p) throw notFound();
    return { pipeline: p };
  },
  notFoundComponent: () => (
    <div className="p-8">
      <p>Pipeline não encontrado.</p>
      <Link to="/app/pipelines" className="text-primary">Voltar</Link>
    </div>
  ),
  errorComponent: ({ error }) => <div className="p-8 text-destructive">Erro: {error.message}</div>,
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.pipeline.name ?? "Pipeline"} — DataFlow Manager` }],
  }),
  component: PipelineDetail,
});

function PipelineDetail() {
  const { pipeline } = Route.useLoaderData();
  const pipelineExecs = executions.filter((e) => e.pipelineId === pipeline.id);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <Link to="/app/pipelines" className="mb-2 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3 w-3" /> Pipelines
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight">{pipeline.name}</h1>
          <p className="text-sm text-muted-foreground">{pipeline.description}</p>
          <div className="mt-3 flex items-center gap-3">
            <StatusBadge status={pipeline.status} />
            <span className="text-xs text-muted-foreground">
              {pipeline.source} → {pipeline.destination} · {pipeline.frequency}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Pausar</Button>
          <Button>Executar agora</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "Execuções (30d)", value: "1.284" },
          { label: "Taxa de sucesso", value: `${pipeline.successRate}%` },
          { label: "Tempo médio", value: `${pipeline.avgDurationSec}s` },
          { label: "Custo estimado", value: "$ 184,30" },
        ].map((s) => (
          <Card key={s.label}><CardContent className="p-5">
            <div className="text-xs text-muted-foreground">{s.label}</div>
            <div className="mt-1 text-2xl font-semibold tabular-nums">{s.value}</div>
          </CardContent></Card>
        ))}
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Visão geral</TabsTrigger>
          <TabsTrigger value="executions">Execuções</TabsTrigger>
          <TabsTrigger value="quality">Qualidade</TabsTrigger>
          <TabsTrigger value="config">Configuração</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader><CardTitle className="text-base">Linhas ingeridas (30d)</CardTitle></CardHeader>
              <CardContent className="h-[260px] pl-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={ingestion30d}>
                    <defs>
                      <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.4} />
                        <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                    <XAxis dataKey="date" stroke="var(--color-muted-foreground)" fontSize={11} tickFormatter={(v) => v.slice(5)} />
                    <YAxis stroke="var(--color-muted-foreground)" fontSize={11} tickFormatter={(v) => `${(v / 1_000_000).toFixed(1)}M`} />
                    <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} formatter={(v: number) => formatNumber(v)} />
                    <Area type="monotone" dataKey="rows" stroke="var(--color-primary)" strokeWidth={2} fill="url(#g2)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="text-base">Tempo de execução (s)</CardTitle></CardHeader>
              <CardContent className="h-[260px] pl-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={ingestion30d.slice(-14).map((d) => ({ date: d.date, sec: 30 + Math.floor(Math.random() * 100) }))}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                    <XAxis dataKey="date" stroke="var(--color-muted-foreground)" fontSize={11} tickFormatter={(v) => v.slice(5)} />
                    <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
                    <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                    <Bar dataKey="sec" fill="var(--color-info)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="executions">
          <Card><CardContent className="p-0">
            <Table>
              <TableHeader><TableRow>
                <TableHead>Status</TableHead><TableHead>Início</TableHead><TableHead>Duração</TableHead>
                <TableHead className="text-right">Lidas</TableHead><TableHead className="text-right">Gravadas</TableHead><TableHead className="text-right">Rejeitadas</TableHead>
              </TableRow></TableHeader>
              <TableBody>
                {pipelineExecs.map((e) => (
                  <TableRow key={e.id}>
                    <TableCell><StatusBadge status={e.status} /></TableCell>
                    <TableCell className="text-sm text-muted-foreground">{formatRelative(e.startedAt)}</TableCell>
                    <TableCell className="tabular-nums">{e.durationSec}s</TableCell>
                    <TableCell className="text-right tabular-nums">{formatNumber(e.rowsRead)}</TableCell>
                    <TableCell className="text-right tabular-nums">{formatNumber(e.rowsWritten)}</TableCell>
                    <TableCell className="text-right tabular-nums">{e.rowsRejected}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent></Card>
        </TabsContent>

        <TabsContent value="quality">
          <Card><CardContent className="p-6 text-sm text-muted-foreground">
            Métricas de qualidade detalhadas estão em <Link to="/app/quality" className="text-primary hover:underline">Qualidade</Link>.
          </CardContent></Card>
        </TabsContent>

        <TabsContent value="config">
          <Card><CardContent className="p-6">
            <dl className="grid grid-cols-2 gap-y-3 text-sm">
              <dt className="text-muted-foreground">Origem</dt><dd>{pipeline.source}</dd>
              <dt className="text-muted-foreground">Destino</dt><dd>{pipeline.destination}</dd>
              <dt className="text-muted-foreground">Tipo de carga</dt><dd>{pipeline.loadType}</dd>
              <dt className="text-muted-foreground">Estratégia</dt><dd>{pipeline.writeStrategy}</dd>
              <dt className="text-muted-foreground">Frequência</dt><dd>{pipeline.frequency}</dd>
              <dt className="text-muted-foreground">Próxima execução</dt><dd>{pipeline.nextRun}</dd>
            </dl>
          </CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
