import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, CheckCircle2 } from "lucide-react";
import { ConnectorIcon, getConnectorLabel } from "@/components/ConnectorIcon";
import type { ConnectorType } from "@/lib/mock-data";

export const Route = createFileRoute("/app/sources")({
  head: () => ({ meta: [{ title: "Origens — DataFlow Manager" }] }),
  component: Sources,
});

const sources = [
  { id: "s1", name: "prod-postgres", type: "postgresql" as ConnectorType, host: "10.0.1.5", db: "orders_prod", status: "ok" },
  { id: "s2", name: "users-mysql", type: "mysql" as ConnectorType, host: "users.db.acme.io", db: "users", status: "ok" },
  { id: "s3", name: "stripe-api", type: "restapi" as ConnectorType, host: "api.stripe.com/v1", db: "—", status: "ok" },
  { id: "s4", name: "events-kafka", type: "kafka" as ConnectorType, host: "kafka-prod:9092", db: "events", status: "ok" },
  { id: "s5", name: "marketing-sheets", type: "googlesheets" as ConnectorType, host: "Drive · marketing", db: "—", status: "warn" },
  { id: "s6", name: "logs-s3", type: "s3" as ConnectorType, host: "s3://acme-logs", db: "—", status: "error" },
  { id: "s7", name: "catalog-mongo", type: "mongodb" as ConnectorType, host: "mongo-prod-0", db: "catalog", status: "ok" },
];

function Sources() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Origens de dados</h1>
          <p className="text-sm text-muted-foreground">
            Configure conexões com bancos, APIs e arquivos de origem.
          </p>
        </div>
        <NewSourceDialog />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sources.map((s) => (
          <Card key={s.id} className="transition-smooth hover:shadow-card-soft">
            <CardContent className="p-5">
              <div className="flex items-start gap-3">
                <ConnectorIcon type={s.type} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="truncate font-semibold">{s.name}</div>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        s.status === "ok" ? "bg-success" : s.status === "warn" ? "bg-warning" : "bg-destructive"
                      }`}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground">{getConnectorLabel(s.type)}</div>
                </div>
              </div>
              <dl className="mt-4 space-y-2 text-xs">
                <div className="flex justify-between"><dt className="text-muted-foreground">Host</dt><dd className="font-mono">{s.host}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Database</dt><dd>{s.db}</dd></div>
              </dl>
              <div className="mt-4 flex gap-2">
                <Button size="sm" variant="outline" className="flex-1">Testar</Button>
                <Button size="sm" variant="outline" className="flex-1">Editar</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function NewSourceDialog() {
  const [type, setType] = useState<string>("postgresql");
  const [tested, setTested] = useState(false);
  const isApi = type === "restapi";

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="gap-2"><Plus className="h-4 w-4" /> Nova origem</Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Nova origem de dados</DialogTitle>
          <DialogDescription>Configure os parâmetros de conexão.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-2 md:grid-cols-2">
          <div className="space-y-1.5">
            <Label>Nome</Label>
            <Input placeholder="prod-postgres" />
          </div>
          <div className="space-y-1.5">
            <Label>Tipo de conector</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="postgresql">PostgreSQL</SelectItem>
                <SelectItem value="mysql">MySQL</SelectItem>
                <SelectItem value="mongodb">MongoDB</SelectItem>
                <SelectItem value="restapi">REST API</SelectItem>
                <SelectItem value="s3">Amazon S3</SelectItem>
                <SelectItem value="kafka">Apache Kafka</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {!isApi ? (
            <>
              <div className="space-y-1.5"><Label>Host</Label><Input placeholder="db.acme.io" /></div>
              <div className="space-y-1.5"><Label>Porta</Label><Input placeholder="5432" /></div>
              <div className="space-y-1.5"><Label>Banco de dados</Label><Input placeholder="orders" /></div>
              <div className="space-y-1.5"><Label>Usuário</Label><Input placeholder="readonly" /></div>
              <div className="space-y-1.5 md:col-span-2"><Label>Senha</Label><Input type="password" placeholder="••••••••" /></div>
              <div className="space-y-1.5 md:col-span-2"><Label>Parâmetros adicionais</Label><Input placeholder="sslmode=require&connect_timeout=10" /></div>
            </>
          ) : (
            <>
              <div className="space-y-1.5 md:col-span-2"><Label>Base URL</Label><Input placeholder="https://api.exemplo.com/v1" /></div>
              <div className="space-y-1.5"><Label>Método HTTP</Label>
                <Select defaultValue="GET">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="GET">GET</SelectItem>
                    <SelectItem value="POST">POST</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5"><Label>Autenticação</Label>
                <Select defaultValue="bearer">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bearer">Bearer Token</SelectItem>
                    <SelectItem value="basic">Basic Auth</SelectItem>
                    <SelectItem value="apikey">API Key</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5 md:col-span-2"><Label>Headers</Label><Input placeholder='{"Authorization":"Bearer …"}' /></div>
              <div className="space-y-1.5"><Label>Paginação</Label>
                <Select defaultValue="cursor">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cursor">Cursor</SelectItem>
                    <SelectItem value="offset">Offset</SelectItem>
                    <SelectItem value="page">Página</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5"><Label>Limite (req/min)</Label><Input placeholder="60" /></div>
              <div className="space-y-1.5 md:col-span-2"><Label>Campo de data incremental</Label><Input placeholder="updated_at" /></div>
            </>
          )}
        </div>
        <DialogFooter className="flex items-center justify-between gap-2 sm:justify-between">
          <Button variant="outline" onClick={() => setTested(true)} className="gap-1.5">
            {tested && <CheckCircle2 className="h-4 w-4 text-success" />}
            {tested ? "Conexão OK" : "Testar conexão"}
          </Button>
          <Button>Salvar origem</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
