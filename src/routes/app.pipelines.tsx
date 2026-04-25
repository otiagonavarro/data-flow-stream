import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Plus, Search, ArrowRight, Check } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { ConnectorIcon } from "@/components/ConnectorIcon";
import { pipelines } from "@/lib/mock-data";
import { formatNumber, formatRelative } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/pipelines")({
  head: () => ({ meta: [{ title: "Pipelines — DataFlow Manager" }] }),
  component: PipelinesPage,
});

function PipelinesPage() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<string>("all");

  const filtered = pipelines.filter((p) => {
    if (status !== "all" && p.status !== status) return false;
    if (q && !p.name.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Pipelines</h1>
          <p className="text-sm text-muted-foreground">
            Configure ingestões entre origens e destinos.
          </p>
        </div>
        <NewPipelineWizard />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative max-w-xs flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar pipeline…" className="pl-9" />
        </div>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-44"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os status</SelectItem>
            <SelectItem value="active">Ativo</SelectItem>
            <SelectItem value="running">Executando</SelectItem>
            <SelectItem value="paused">Pausado</SelectItem>
            <SelectItem value="failed">Falha</SelectItem>
            <SelectItem value="delayed">Atrasado</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pipeline</TableHead>
                <TableHead>Origem</TableHead>
                <TableHead>Destino</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Frequência</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Linhas hoje</TableHead>
                <TableHead className="text-right">Última exec.</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((p) => (
                <TableRow key={p.id} className="cursor-pointer hover:bg-muted/40">
                  <TableCell>
                    <Link to="/app/pipelines/$id" params={{ id: p.id }} className="font-medium text-primary hover:underline">
                      {p.name}
                    </Link>
                    <div className="text-xs text-muted-foreground">{p.description}</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <ConnectorIcon type={p.sourceType} size="sm" />
                      <span className="text-sm">{p.source}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <ConnectorIcon type={p.destinationType} size="sm" />
                      <span className="text-sm">{p.destination}</span>
                    </div>
                  </TableCell>
                  <TableCell><span className="text-xs uppercase tracking-wide text-muted-foreground">{p.loadType}</span></TableCell>
                  <TableCell className="text-sm">{p.frequency}</TableCell>
                  <TableCell><StatusBadge status={p.status} /></TableCell>
                  <TableCell className="text-right tabular-nums">{formatNumber(p.rowsToday)}</TableCell>
                  <TableCell className="text-right text-sm text-muted-foreground">{formatRelative(p.lastRun)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filtered.length === 0 && (
            <div className="p-12 text-center text-sm text-muted-foreground">
              Nenhum pipeline encontrado.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

const steps = [
  { n: 1, label: "Origem" },
  { n: 2, label: "Destino" },
  { n: 3, label: "Mapeamento" },
  { n: 4, label: "Schema" },
  { n: 5, label: "Estratégia" },
  { n: 6, label: "Agendamento" },
  { n: 7, label: "Revisão" },
];

function NewPipelineWizard() {
  const [step, setStep] = useState(1);

  return (
    <Dialog onOpenChange={() => setStep(1)}>
      <DialogTrigger asChild>
        <Button className="gap-2"><Plus className="h-4 w-4" /> Novo pipeline</Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Novo pipeline de ingestão</DialogTitle>
          <DialogDescription>Configure em 7 etapas.</DialogDescription>
        </DialogHeader>

        {/* Stepper */}
        <ol className="flex items-center gap-1 overflow-x-auto pb-2">
          {steps.map((s) => (
            <li key={s.n} className="flex items-center gap-1">
              <button
                onClick={() => setStep(s.n)}
                className={cn(
                  "flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs transition-smooth",
                  step === s.n
                    ? "bg-primary text-primary-foreground"
                    : step > s.n
                      ? "text-success"
                      : "text-muted-foreground hover:bg-muted",
                )}
              >
                <span
                  className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold",
                    step === s.n ? "bg-white/20" : step > s.n ? "bg-success/20" : "bg-muted",
                  )}
                >
                  {step > s.n ? <Check className="h-3 w-3" /> : s.n}
                </span>
                <span className="font-medium">{s.label}</span>
              </button>
              {s.n < steps.length && <ArrowRight className="h-3 w-3 text-muted-foreground" />}
            </li>
          ))}
        </ol>

        <div className="min-h-[260px] space-y-4 py-2">
          {step === 1 && (
            <div className="space-y-3">
              <Label>Selecione a origem</Label>
              <Select defaultValue="prod-postgres">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="prod-postgres">prod-postgres (PostgreSQL)</SelectItem>
                  <SelectItem value="users-mysql">users-mysql (MySQL)</SelectItem>
                  <SelectItem value="stripe-api">stripe-api (REST API)</SelectItem>
                </SelectContent>
              </Select>
              <Label>Tabela / endpoint</Label>
              <Input placeholder="public.orders" />
            </div>
          )}
          {step === 2 && (
            <div className="space-y-3">
              <Label>Selecione o destino</Label>
              <Select defaultValue="analytics-bq">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="analytics-bq">analytics-bq (BigQuery)</SelectItem>
                  <SelectItem value="warehouse-sf">warehouse-sf (Snowflake)</SelectItem>
                  <SelectItem value="lake-delta">lake-delta (Delta Lake)</SelectItem>
                </SelectContent>
              </Select>
              <Label>Tabela de destino</Label>
              <Input placeholder="raw.orders" />
            </div>
          )}
          {step === 3 && (
            <div className="space-y-3">
              <Label>Mapeamento de colunas</Label>
              <div className="rounded-md border">
                <Table>
                  <TableHeader><TableRow><TableHead>Origem</TableHead><TableHead>Destino</TableHead><TableHead>Incluir</TableHead></TableRow></TableHeader>
                  <TableBody>
                    {["id", "user_id", "amount", "status", "created_at"].map((f) => (
                      <TableRow key={f}>
                        <TableCell className="font-mono text-xs">{f}</TableCell>
                        <TableCell><Input defaultValue={f} className="h-8" /></TableCell>
                        <TableCell><input type="checkbox" defaultChecked className="h-4 w-4" /></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}
          {step === 4 && (
            <div className="space-y-3">
              <Label>Schema detectado</Label>
              <div className="rounded-md border bg-muted/30 p-4 font-mono text-xs">
                <div>id <span className="text-info">BIGINT</span> NOT NULL</div>
                <div>user_id <span className="text-info">BIGINT</span></div>
                <div>amount <span className="text-info">NUMERIC(10,2)</span></div>
                <div>status <span className="text-info">VARCHAR(32)</span></div>
                <div>created_at <span className="text-info">TIMESTAMP</span></div>
              </div>
            </div>
          )}
          {step === 5 && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Tipo de carga</Label>
                  <Select defaultValue="incremental">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full">Full load</SelectItem>
                      <SelectItem value="incremental">Incremental</SelectItem>
                      <SelectItem value="cdc">CDC</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Estratégia de escrita</Label>
                  <Select defaultValue="merge">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="append">Append</SelectItem>
                      <SelectItem value="overwrite">Overwrite</SelectItem>
                      <SelectItem value="merge">Merge</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5"><Label>Campo incremental</Label><Input placeholder="updated_at" /></div>
                <div className="space-y-1.5"><Label>Chave primária</Label><Input placeholder="id" /></div>
              </div>
            </div>
          )}
          {step === 6 && (
            <div className="space-y-3">
              <Label>Frequência de execução</Label>
              <Select defaultValue="15min">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="realtime">Tempo real</SelectItem>
                  <SelectItem value="5min">A cada 5 min</SelectItem>
                  <SelectItem value="15min">A cada 15 min</SelectItem>
                  <SelectItem value="1h">A cada 1 hora</SelectItem>
                  <SelectItem value="1d">Diário</SelectItem>
                </SelectContent>
              </Select>
              <Label>Cron customizado (opcional)</Label>
              <Input placeholder="*/15 * * * *" />
            </div>
          )}
          {step === 7 && (
            <div className="space-y-3 rounded-md border bg-muted/30 p-4 text-sm">
              <div className="font-semibold">Revisão</div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="text-muted-foreground">Origem</div><div>prod-postgres / public.orders</div>
                <div className="text-muted-foreground">Destino</div><div>analytics-bq / raw.orders</div>
                <div className="text-muted-foreground">Carga</div><div>incremental · merge</div>
                <div className="text-muted-foreground">Frequência</div><div>a cada 15 min</div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="flex items-center justify-between sm:justify-between">
          <Button variant="outline" disabled={step === 1} onClick={() => setStep((s) => s - 1)}>Voltar</Button>
          {step < 7 ? (
            <Button onClick={() => setStep((s) => s + 1)}>Próximo</Button>
          ) : (
            <Button>Salvar pipeline</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
