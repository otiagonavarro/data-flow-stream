import {
  Database,
  Cloud,
  FileSpreadsheet,
  Globe,
  Layers,
  Server,
  Zap,
  HardDrive,
} from "lucide-react";
import type { ConnectorType } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const map: Record<ConnectorType, { icon: typeof Database; tone: string; label: string }> = {
  postgresql: { icon: Database, tone: "text-info bg-info/10", label: "PostgreSQL" },
  mysql: { icon: Database, tone: "text-warning bg-warning/15", label: "MySQL" },
  mariadb: { icon: Database, tone: "text-warning bg-warning/15", label: "MariaDB" },
  sqlserver: { icon: Server, tone: "text-destructive bg-destructive/10", label: "SQL Server" },
  mongodb: { icon: Layers, tone: "text-success bg-success/10", label: "MongoDB" },
  bigquery: { icon: Cloud, tone: "text-info bg-info/10", label: "BigQuery" },
  googlesheets: { icon: FileSpreadsheet, tone: "text-success bg-success/10", label: "Sheets" },
  restapi: { icon: Globe, tone: "text-primary bg-primary/10", label: "REST API" },
  s3: { icon: HardDrive, tone: "text-warning bg-warning/15", label: "S3" },
  gcs: { icon: HardDrive, tone: "text-info bg-info/10", label: "GCS" },
  kafka: { icon: Zap, tone: "text-destructive bg-destructive/10", label: "Kafka" },
  snowflake: { icon: Cloud, tone: "text-info bg-info/10", label: "Snowflake" },
  deltalake: { icon: Layers, tone: "text-primary bg-primary/10", label: "Delta Lake" },
};

export function ConnectorIcon({
  type,
  size = "md",
}: {
  type: ConnectorType;
  size?: "sm" | "md" | "lg";
}) {
  const cfg = map[type];
  const Icon = cfg.icon;
  const dims = size === "lg" ? "h-12 w-12" : size === "sm" ? "h-7 w-7" : "h-9 w-9";
  const ic = size === "lg" ? "h-6 w-6" : size === "sm" ? "h-3.5 w-3.5" : "h-4.5 w-4.5";
  return (
    <div className={cn("flex items-center justify-center rounded-md", cfg.tone, dims)}>
      <Icon className={ic} />
    </div>
  );
}

export function getConnectorLabel(type: ConnectorType) {
  return map[type].label;
}
