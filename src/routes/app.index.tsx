import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Database,
  TrendingUp,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatusBadge } from "@/components/StatusBadge";
import {
  alerts,
  dashboardStats,
  executions,
  ingestion30d,
  pipelines,
} from "@/lib/mock-data";
import { formatNumber, formatRelative } from "@/lib/format";

export const Route = createFileRoute("/app/")({
  head: () => ({ meta: [{ title: "Dashboard — DataFlow Manager" }] }),
  component: Dashboard,
});

function Dashboard() {
  const cards = [
    {
      label: "Pipelines ativos",
      value: dashboardStats.activePipelines,
      icon: Activity,
      tone: "text-success bg-success/10",
      hint: `${pipelines.length} pipelines no total`,
    },
    {
      label: "Pipelines com erro",
      value: dashboardStats.failedPipelines,
      icon: AlertTriangle,
      tone: "text-destructive bg-destructive/10",
      hint: "Requerem atenção imediata",
    },
    {
      label: "Linhas hoje",
      value: formatNumber(dashboardStats.rowsToday),
      icon: Database,
      tone: "text-info bg-info/10",
      hint: "+12,4% vs ontem",
    },
    {
      label: "Linhas (7d)",
      value: formatNumber(dashboardStats.rows7d),
      icon: TrendingUp,
      tone: "text-primary bg-primary/10",
      hint: "Volume acumulado",
    },
    {
      label: "Taxa de sucesso",
      value: `${dashboardStats.successRate}%`,
      icon: CheckCircle2,
      tone: "text-success bg-success/10",
      hint: "Últimas 24h",
    },
    {
      label: "Tempo médio",
      value: `${dashboardStats.avgDurationSec}s`,
      icon: Clock,
      tone: "text-warning bg-warning/15",
      hint: "Por execução",
    },
  ];

  const topVolume = [...pipelines].sort((a, b) => b.rowsToday - a.rowsToday).slice(0, 5);
  const topErrors = [...pipelines].sort((a, b) => a.successRate - b.successRate).slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Visão geral da operação de ingestão de dados.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {cards.map((c) => (
          <Card key={c.label} className="overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {c.label}
                  </div>
                  <div className="mt-2 text-2xl font-semibold tabular-nums">{c.value}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{c.hint}</div>
                </div>
                <div className={`flex h-9 w-9 items-center justify-center rounded-md ${c.tone}`}>
                  <c.icon className="h-4 w-4" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Linhas ingeridas — últimos 30 dias</CardTitle>
          </CardHeader>
          <CardContent className="h-[260px] pl-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ingestion30d}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="date" stroke="var(--color-muted-foreground)" fontSize={11} tickFormatter={(v) => v.slice(5)} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} tickFormatter={(v) => `${(v / 1_000_000).toFixed(1)}M`} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                  formatter={(v: number) => formatNumber(v)}
                />
                <Area type="monotone" dataKey="rows" stroke="var(--color-primary)" strokeWidth={2} fill="url(#g1)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Execuções por dia</CardTitle>
          </CardHeader>
          <CardContent className="h-[260px] pl-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ingestion30d.slice(-14)}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="date" stroke="var(--color-muted-foreground)" fontSize={11} tickFormatter={(v) => v.slice(5)} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="successes" stackId="a" fill="var(--color-success)" radius={[0, 0, 0, 0]} />
                <Bar dataKey="failures" stackId="a" fill="var(--color-destructive)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tables */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-base">Maior volume hoje</CardTitle>
            <Link to="/app/pipelines" className="text-xs font-medium text-primary hover:underline">
              Ver todos
            </Link>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pipeline</TableHead>
                  <TableHead className="text-right">Linhas</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topVolume.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.name}</TableCell>
                    <TableCell className="text-right tabular-nums">{formatNumber(p.rowsToday)}</TableCell>
                    <TableCell className="text-right"><StatusBadge status={p.status} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-base">Maior taxa de erro</CardTitle>
            <Link to="/app/quality" className="text-xs font-medium text-primary hover:underline">
              Ver qualidade
            </Link>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pipeline</TableHead>
                  <TableHead className="text-right">Sucesso</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topErrors.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.name}</TableCell>
                    <TableCell className="text-right tabular-nums">{p.successRate}%</TableCell>
                    <TableCell className="text-right"><StatusBadge status={p.status} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Recent executions + alerts */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-base">Últimas execuções</CardTitle>
            <Link to="/app/executions" className="text-xs font-medium text-primary hover:underline">
              Ver tudo
            </Link>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pipeline</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Início</TableHead>
                  <TableHead className="text-right">Linhas</TableHead>
                  <TableHead className="text-right">Duração</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {executions.slice(0, 6).map((e) => (
                  <TableRow key={e.id}>
                    <TableCell className="font-medium">{e.pipelineName}</TableCell>
                    <TableCell><StatusBadge status={e.status} /></TableCell>
                    <TableCell className="text-muted-foreground">{formatRelative(e.startedAt)}</TableCell>
                    <TableCell className="text-right tabular-nums">{formatNumber(e.rowsWritten)}</TableCell>
                    <TableCell className="text-right tabular-nums">{e.durationSec}s</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-base">Alertas recentes</CardTitle>
            <Link to="/app/alerts" className="text-xs font-medium text-primary hover:underline">
              Ver tudo
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {alerts.slice(0, 5).map((a) => (
              <div
                key={a.id}
                className="flex items-start gap-3 rounded-md border border-border p-3 transition-smooth hover:bg-muted/50"
              >
                <div
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${
                    a.severity === "critical"
                      ? "bg-destructive/10 text-destructive"
                      : a.severity === "warning"
                        ? "bg-warning/15 text-warning-foreground"
                        : "bg-info/10 text-info"
                  }`}
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{a.pipeline}</div>
                  <div className="line-clamp-2 text-xs text-muted-foreground">{a.message}</div>
                  <div className="mt-1 text-[11px] text-muted-foreground">
                    {formatRelative(a.createdAt)} · via {a.channel}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* unused but imported helper to avoid dead code */}
      <LineChart data={[]} className="hidden" />
    </div>
  );
}
