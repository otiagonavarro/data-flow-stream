// Mocked data for DataFlow Manager

export type PipelineStatus =
  | "active"
  | "paused"
  | "running"
  | "failed"
  | "delayed"
  | "configuring";

export type ExecutionStatus = "success" | "failed" | "running" | "delayed";

export type ConnectorType =
  | "postgresql"
  | "mysql"
  | "mariadb"
  | "sqlserver"
  | "mongodb"
  | "bigquery"
  | "googlesheets"
  | "restapi"
  | "s3"
  | "gcs"
  | "kafka"
  | "snowflake"
  | "deltalake";

export interface Connector {
  id: string;
  name: string;
  type: ConnectorType;
  category: "source" | "destination" | "both";
  status: "available" | "beta" | "coming_soon";
  description: string;
  configured: number;
}

export interface Pipeline {
  id: string;
  name: string;
  description: string;
  source: string;
  sourceType: ConnectorType;
  destination: string;
  destinationType: ConnectorType;
  frequency: string;
  loadType: "full" | "incremental" | "cdc";
  writeStrategy: "append" | "overwrite" | "merge";
  status: PipelineStatus;
  lastRun: string;
  nextRun: string;
  rowsToday: number;
  successRate: number;
  avgDurationSec: number;
}

export interface Execution {
  id: string;
  pipelineId: string;
  pipelineName: string;
  status: ExecutionStatus;
  startedAt: string;
  finishedAt: string | null;
  durationSec: number;
  rowsRead: number;
  rowsWritten: number;
  rowsRejected: number;
  volumeMb: number;
  errorMessage?: string;
}

export interface Alert {
  id: string;
  pipeline: string;
  type:
    | "execution_failed"
    | "delayed"
    | "low_volume"
    | "high_volume"
    | "schema_error"
    | "rejected_increase"
    | "sla_violated";
  severity: "critical" | "warning" | "info";
  message: string;
  channel: "email" | "slack" | "webhook";
  createdAt: string;
  resolved: boolean;
}

export const connectors: Connector[] = [
  { id: "c1", name: "PostgreSQL", type: "postgresql", category: "both", status: "available", description: "Banco relacional open-source com replicação lógica para CDC.", configured: 4 },
  { id: "c2", name: "MySQL", type: "mysql", category: "source", status: "available", description: "MySQL 5.7+ com suporte a binlog para captura incremental.", configured: 2 },
  { id: "c3", name: "MariaDB", type: "mariadb", category: "source", status: "available", description: "Fork do MySQL com extensões adicionais.", configured: 1 },
  { id: "c4", name: "SQL Server", type: "sqlserver", category: "source", status: "available", description: "Microsoft SQL Server com CDC nativo.", configured: 1 },
  { id: "c5", name: "MongoDB", type: "mongodb", category: "source", status: "available", description: "NoSQL document store com change streams.", configured: 2 },
  { id: "c6", name: "BigQuery", type: "bigquery", category: "destination", status: "available", description: "Data warehouse serverless do Google Cloud.", configured: 3 },
  { id: "c7", name: "Snowflake", type: "snowflake", category: "destination", status: "available", description: "Cloud data platform com separação compute/storage.", configured: 2 },
  { id: "c8", name: "Google Sheets", type: "googlesheets", category: "source", status: "available", description: "Planilhas do Google como fonte de dados.", configured: 3 },
  { id: "c9", name: "REST API", type: "restapi", category: "source", status: "available", description: "Endpoints HTTP com paginação e auth configurável.", configured: 5 },
  { id: "c10", name: "Amazon S3", type: "s3", category: "both", status: "available", description: "Object storage para parquet, csv, json.", configured: 4 },
  { id: "c11", name: "Google Cloud Storage", type: "gcs", category: "both", status: "available", description: "Object storage do GCP.", configured: 2 },
  { id: "c12", name: "Apache Kafka", type: "kafka", category: "source", status: "beta", description: "Streaming de eventos em tempo real.", configured: 1 },
  { id: "c13", name: "Delta Lake", type: "deltalake", category: "destination", status: "available", description: "Lakehouse com transações ACID sobre parquet.", configured: 1 },
];

export const pipelines: Pipeline[] = [
  { id: "p1", name: "orders_postgres_to_bigquery", description: "Replicação CDC dos pedidos do banco transacional", source: "prod-postgres", sourceType: "postgresql", destination: "analytics-bq", destinationType: "bigquery", frequency: "5 min", loadType: "cdc", writeStrategy: "merge", status: "active", lastRun: "2025-04-25T10:55:00Z", nextRun: "2025-04-25T11:00:00Z", rowsToday: 124300, successRate: 99.4, avgDurationSec: 42 },
  { id: "p2", name: "users_mysql_to_snowflake", description: "Sincronização incremental de usuários", source: "users-mysql", sourceType: "mysql", destination: "warehouse-sf", destinationType: "snowflake", frequency: "1 hora", loadType: "incremental", writeStrategy: "merge", status: "active", lastRun: "2025-04-25T10:00:00Z", nextRun: "2025-04-25T11:00:00Z", rowsToday: 45200, successRate: 98.1, avgDurationSec: 128 },
  { id: "p3", name: "stripe_api_to_bigquery", description: "Ingestão de cobranças via REST API do Stripe", source: "stripe-api", sourceType: "restapi", destination: "analytics-bq", destinationType: "bigquery", frequency: "15 min", loadType: "incremental", writeStrategy: "append", status: "running", lastRun: "2025-04-25T10:45:00Z", nextRun: "2025-04-25T11:00:00Z", rowsToday: 8920, successRate: 96.5, avgDurationSec: 75 },
  { id: "p4", name: "events_kafka_to_deltalake", description: "Stream de eventos para data lake", source: "events-kafka", sourceType: "kafka", destination: "lake-delta", destinationType: "deltalake", frequency: "Tempo real", loadType: "incremental", writeStrategy: "append", status: "active", lastRun: "2025-04-25T10:59:00Z", nextRun: "2025-04-25T11:00:00Z", rowsToday: 2840000, successRate: 99.9, avgDurationSec: 3 },
  { id: "p5", name: "campaigns_sheets_to_postgres", description: "Importação de campanhas de marketing", source: "marketing-sheets", sourceType: "googlesheets", destination: "marketing-pg", destinationType: "postgresql", frequency: "1 dia", loadType: "full", writeStrategy: "overwrite", status: "delayed", lastRun: "2025-04-24T22:00:00Z", nextRun: "2025-04-25T22:00:00Z", rowsToday: 1240, successRate: 91.2, avgDurationSec: 18 },
  { id: "p6", name: "logs_s3_to_bigquery", description: "Carga de logs de aplicação do bucket S3", source: "logs-s3", sourceType: "s3", destination: "analytics-bq", destinationType: "bigquery", frequency: "30 min", loadType: "incremental", writeStrategy: "append", status: "failed", lastRun: "2025-04-25T10:30:00Z", nextRun: "2025-04-25T11:00:00Z", rowsToday: 0, successRate: 78.4, avgDurationSec: 215 },
  { id: "p7", name: "products_mongodb_to_snowflake", description: "Catálogo de produtos com schema dinâmico", source: "catalog-mongo", sourceType: "mongodb", destination: "warehouse-sf", destinationType: "snowflake", frequency: "2 horas", loadType: "incremental", writeStrategy: "merge", status: "active", lastRun: "2025-04-25T09:00:00Z", nextRun: "2025-04-25T11:00:00Z", rowsToday: 12400, successRate: 97.8, avgDurationSec: 95 },
  { id: "p8", name: "salesforce_api_to_bigquery", description: "Sincronização de contas e oportunidades", source: "salesforce-api", sourceType: "restapi", destination: "analytics-bq", destinationType: "bigquery", frequency: "6 horas", loadType: "incremental", writeStrategy: "merge", status: "paused", lastRun: "2025-04-24T18:00:00Z", nextRun: "—", rowsToday: 0, successRate: 95.0, avgDurationSec: 320 },
];

const now = new Date("2025-04-25T11:00:00Z").getTime();

export const executions: Execution[] = Array.from({ length: 24 }).map((_, i) => {
  const p = pipelines[i % pipelines.length];
  const startedAt = new Date(now - i * 1000 * 60 * 23).toISOString();
  const duration = 20 + Math.floor(Math.random() * 200);
  const finishedAt = new Date(now - i * 1000 * 60 * 23 + duration * 1000).toISOString();
  const failed = i % 9 === 3;
  const running = i === 0;
  const rowsRead = 1000 + Math.floor(Math.random() * 50000);
  return {
    id: `e${i + 1}`,
    pipelineId: p.id,
    pipelineName: p.name,
    status: running ? "running" : failed ? "failed" : "success",
    startedAt,
    finishedAt: running ? null : finishedAt,
    durationSec: running ? 0 : duration,
    rowsRead: failed ? Math.floor(rowsRead / 2) : rowsRead,
    rowsWritten: failed ? 0 : rowsRead - Math.floor(Math.random() * 50),
    rowsRejected: Math.floor(Math.random() * 30),
    volumeMb: Math.round((rowsRead * 0.0012) * 100) / 100,
    errorMessage: failed ? "Connection timeout: source returned 504 after 30s" : undefined,
  };
});

export const alerts: Alert[] = [
  { id: "a1", pipeline: "logs_s3_to_bigquery", type: "execution_failed", severity: "critical", message: "Falha consecutiva (3x) ao conectar ao bucket logs-s3", channel: "slack", createdAt: "2025-04-25T10:31:00Z", resolved: false },
  { id: "a2", pipeline: "campaigns_sheets_to_postgres", type: "delayed", severity: "warning", message: "Pipeline atrasado em 4h em relação ao SLA", channel: "email", createdAt: "2025-04-25T08:00:00Z", resolved: false },
  { id: "a3", pipeline: "stripe_api_to_bigquery", type: "rejected_increase", severity: "warning", message: "Linhas rejeitadas aumentaram 35% nas últimas 6 execuções", channel: "slack", createdAt: "2025-04-25T07:15:00Z", resolved: false },
  { id: "a4", pipeline: "users_mysql_to_snowflake", type: "schema_error", severity: "critical", message: "Coluna `email_verified` mudou de boolean para tinyint", channel: "webhook", createdAt: "2025-04-24T22:40:00Z", resolved: true },
  { id: "a5", pipeline: "orders_postgres_to_bigquery", type: "low_volume", severity: "info", message: "Volume 22% abaixo da média histórica", channel: "email", createdAt: "2025-04-24T16:10:00Z", resolved: true },
  { id: "a6", pipeline: "products_mongodb_to_snowflake", type: "sla_violated", severity: "warning", message: "SLA de freshness (2h) violado em 35min", channel: "slack", createdAt: "2025-04-24T14:00:00Z", resolved: true },
];

// 30-day historical metrics
export const ingestion30d = Array.from({ length: 30 }).map((_, i) => {
  const date = new Date(now - (29 - i) * 86400000);
  const base = 2_500_000 + Math.sin(i / 3) * 400_000 + Math.random() * 300_000;
  return {
    date: date.toISOString().slice(0, 10),
    rows: Math.floor(base),
    failures: Math.floor(2 + Math.random() * 8),
    successes: Math.floor(180 + Math.random() * 40),
  };
});

export const dashboardStats = {
  activePipelines: pipelines.filter((p) => p.status === "active").length,
  failedPipelines: pipelines.filter((p) => p.status === "failed").length,
  rowsToday: pipelines.reduce((s, p) => s + p.rowsToday, 0),
  rows7d: ingestion30d.slice(-7).reduce((s, d) => s + d.rows, 0),
  successRate: 97.6,
  avgDurationSec: 88,
};

export const qualityMetrics = pipelines.map((p) => ({
  pipelineId: p.id,
  pipelineName: p.name,
  completeness: Math.round((92 + Math.random() * 8) * 10) / 10,
  freshnessMinutes: Math.floor(Math.random() * 120),
  duplicates: Math.floor(Math.random() * 200),
  rejectedRows: Math.floor(Math.random() * 800),
  schemaErrors: Math.floor(Math.random() * 5),
  nullFields: Math.round(Math.random() * 8 * 10) / 10,
  volumeVariation: Math.round((Math.random() * 30 - 15) * 10) / 10,
  slaCompliant: Math.random() > 0.2,
}));
