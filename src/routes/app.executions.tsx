import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { StatusBadge } from "@/components/StatusBadge";
import { executions } from "@/lib/mock-data";
import { formatBytes, formatDuration, formatNumber, formatRelative } from "@/lib/format";
import { Search } from "lucide-react";

export const Route = createFileRoute("/app/executions")({
  head: () => ({ meta: [{ title: "Execuções — DataFlow Manager" }] }),
  component: Executions,
});

function Executions() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<string>("all");

  const filtered = executions.filter((e) => {
    if (status !== "all" && e.status !== status) return false;
    if (q && !e.pipelineName.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Histórico de execuções</h1>
        <p className="text-sm text-muted-foreground">
          Acompanhe cada rodada dos seus pipelines em detalhe.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative max-w-xs flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar pipeline…" className="pl-9" />
        </div>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-44"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="success">Sucesso</SelectItem>
            <SelectItem value="failed">Falha</SelectItem>
            <SelectItem value="running">Executando</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pipeline</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Início</TableHead>
                <TableHead>Duração</TableHead>
                <TableHead className="text-right">Lidas</TableHead>
                <TableHead className="text-right">Gravadas</TableHead>
                <TableHead className="text-right">Rejeitadas</TableHead>
                <TableHead className="text-right">Volume</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((e) => (
                <Sheet key={e.id}>
                  <SheetTrigger asChild>
                    <TableRow className="cursor-pointer hover:bg-muted/40">
                      <TableCell className="font-medium">{e.pipelineName}</TableCell>
                      <TableCell><StatusBadge status={e.status} /></TableCell>
                      <TableCell className="text-sm text-muted-foreground">{formatRelative(e.startedAt)}</TableCell>
                      <TableCell className="tabular-nums">{formatDuration(e.durationSec)}</TableCell>
                      <TableCell className="text-right tabular-nums">{formatNumber(e.rowsRead)}</TableCell>
                      <TableCell className="text-right tabular-nums">{formatNumber(e.rowsWritten)}</TableCell>
                      <TableCell className="text-right tabular-nums">{e.rowsRejected}</TableCell>
                      <TableCell className="text-right tabular-nums">{formatBytes(e.volumeMb)}</TableCell>
                    </TableRow>
                  </SheetTrigger>
                  <SheetContent className="w-full max-w-2xl overflow-y-auto sm:max-w-2xl">
                    <SheetHeader>
                      <SheetTitle>{e.pipelineName}</SheetTitle>
                      <SheetDescription>Execução #{e.id} · {formatRelative(e.startedAt)}</SheetDescription>
                    </SheetHeader>
                    <div className="mt-6 space-y-6">
                      <div className="grid grid-cols-2 gap-3">
                        <Stat label="Status"><StatusBadge status={e.status} /></Stat>
                        <Stat label="Duração">{formatDuration(e.durationSec)}</Stat>
                        <Stat label="Linhas lidas">{formatNumber(e.rowsRead)}</Stat>
                        <Stat label="Linhas gravadas">{formatNumber(e.rowsWritten)}</Stat>
                        <Stat label="Linhas rejeitadas">{e.rowsRejected}</Stat>
                        <Stat label="Volume">{formatBytes(e.volumeMb)}</Stat>
                      </div>

                      {e.errorMessage && (
                        <div className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
                          <div className="mb-1 font-semibold">Erro</div>
                          <code className="font-mono text-xs">{e.errorMessage}</code>
                        </div>
                      )}

                      <div>
                        <div className="mb-2 text-sm font-semibold">Logs</div>
                        <pre className="max-h-72 overflow-auto rounded-md border bg-muted/30 p-3 font-mono text-[11px] leading-relaxed">
{`[${e.startedAt}] INFO  starting pipeline ${e.pipelineName}
[${e.startedAt}] INFO  connecting to source...
[${e.startedAt}] INFO  source connected (latency: 42ms)
[${e.startedAt}] INFO  reading batch 1 (limit=10000)
[${e.startedAt}] INFO  read ${formatNumber(e.rowsRead)} rows
[${e.startedAt}] INFO  applying transformations
[${e.startedAt}] INFO  writing to destination
${e.status === "failed"
  ? `[${e.startedAt}] ERROR ${e.errorMessage}\n[${e.startedAt}] FATAL execution aborted`
  : `[${e.finishedAt}] INFO  wrote ${formatNumber(e.rowsWritten)} rows\n[${e.finishedAt}] INFO  pipeline finished successfully`}`}
                        </pre>
                      </div>

                      <div>
                        <div className="mb-2 text-sm font-semibold">Schema detectado</div>
                        <pre className="rounded-md border bg-muted/30 p-3 font-mono text-[11px]">
{`id BIGINT NOT NULL
user_id BIGINT
amount NUMERIC(10,2)
status VARCHAR(32)
created_at TIMESTAMP`}
                        </pre>
                      </div>
                    </div>
                  </SheetContent>
                </Sheet>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function Stat({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-md border bg-card p-3">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="mt-1 text-sm font-semibold">{children}</div>
    </div>
  );
}
