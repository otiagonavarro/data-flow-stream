import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ConnectorIcon } from "@/components/ConnectorIcon";
import { connectors } from "@/lib/mock-data";
import { Search, Settings2 } from "lucide-react";

export const Route = createFileRoute("/app/connectors")({
  head: () => ({ meta: [{ title: "Conectores — DataFlow Manager" }] }),
  component: Connectors,
});

function Connectors() {
  const [tab, setTab] = useState<"all" | "source" | "destination">("all");
  const [q, setQ] = useState("");

  const filtered = connectors.filter((c) => {
    if (tab !== "all" && c.category !== tab && c.category !== "both") return false;
    if (q && !c.name.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Conectores</h1>
        <p className="text-sm text-muted-foreground">
          Catálogo de conectores disponíveis para origens e destinos.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)}>
          <TabsList>
            <TabsTrigger value="all">Todos ({connectors.length})</TabsTrigger>
            <TabsTrigger value="source">Origens</TabsTrigger>
            <TabsTrigger value="destination">Destinos</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar conector…" className="pl-9" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((c) => (
          <Card key={c.id} className="group transition-smooth hover:shadow-elegant hover:-translate-y-0.5">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <ConnectorIcon type={c.type} size="lg" />
                <Badge
                  variant="outline"
                  className={
                    c.status === "available"
                      ? "border-success/30 bg-success/10 text-success"
                      : c.status === "beta"
                        ? "border-info/30 bg-info/10 text-info"
                        : "border-muted-foreground/30 bg-muted text-muted-foreground"
                  }
                >
                  {c.status === "available" ? "Disponível" : c.status === "beta" ? "Beta" : "Em breve"}
                </Badge>
              </div>
              <div className="mt-4">
                <div className="font-semibold">{c.name}</div>
                <div className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                  {c.description}
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <div className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">{c.configured}</span> configurados
                </div>
                <Button size="sm" variant="outline" className="gap-1.5">
                  <Settings2 className="h-3.5 w-3.5" /> Configurar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-lg border border-dashed p-12 text-center text-sm text-muted-foreground">
          Nenhum conector encontrado.
        </div>
      )}
    </div>
  );
}
