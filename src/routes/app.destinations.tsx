import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { ConnectorIcon, getConnectorLabel } from "@/components/ConnectorIcon";
import type { ConnectorType } from "@/lib/mock-data";

export const Route = createFileRoute("/app/destinations")({
  head: () => ({ meta: [{ title: "Destinos — DataFlow Manager" }] }),
  component: Destinations,
});

const destinations = [
  { id: "d1", name: "analytics-bq", type: "bigquery" as ConnectorType, project: "acme-analytics", dataset: "raw", status: "ok" },
  { id: "d2", name: "warehouse-sf", type: "snowflake" as ConnectorType, project: "ACME_DB", dataset: "RAW", status: "ok" },
  { id: "d3", name: "lake-delta", type: "deltalake" as ConnectorType, project: "datalake-prod", dataset: "bronze", status: "ok" },
  { id: "d4", name: "marketing-pg", type: "postgresql" as ConnectorType, project: "marketing", dataset: "public", status: "warn" },
  { id: "d5", name: "exports-gcs", type: "gcs" as ConnectorType, project: "acme-exports", dataset: "—", status: "ok" },
];

function Destinations() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Destinos de dados</h1>
          <p className="text-sm text-muted-foreground">
            Data warehouses, data lakes e bancos onde os dados serão gravados.
          </p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> Novo destino</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {destinations.map((d) => (
          <Card key={d.id} className="transition-smooth hover:shadow-card-soft">
            <CardContent className="p-5">
              <div className="flex items-start gap-3">
                <ConnectorIcon type={d.type} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="truncate font-semibold">{d.name}</div>
                    <span className={`h-2 w-2 rounded-full ${d.status === "ok" ? "bg-success" : "bg-warning"}`} />
                  </div>
                  <div className="text-xs text-muted-foreground">{getConnectorLabel(d.type)}</div>
                </div>
              </div>
              <dl className="mt-4 space-y-2 text-xs">
                <div className="flex justify-between"><dt className="text-muted-foreground">Projeto</dt><dd className="font-mono">{d.project}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Dataset/Schema</dt><dd className="font-mono">{d.dataset}</dd></div>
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
