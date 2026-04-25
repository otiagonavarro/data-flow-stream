import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { PipelineStatus, ExecutionStatus } from "@/lib/mock-data";

const map: Record<string, { label: string; cls: string }> = {
  active: { label: "Ativo", cls: "border-success/30 bg-success/10 text-success" },
  paused: { label: "Pausado", cls: "border-muted-foreground/30 bg-muted text-muted-foreground" },
  running: { label: "Executando", cls: "border-info/30 bg-info/10 text-info" },
  success: { label: "Sucesso", cls: "border-success/30 bg-success/10 text-success" },
  failed: { label: "Falha", cls: "border-destructive/30 bg-destructive/10 text-destructive" },
  delayed: { label: "Atrasado", cls: "border-warning/40 bg-warning/15 text-warning-foreground" },
  configuring: { label: "Em configuração", cls: "border-info/30 bg-info/10 text-info" },
};

export function StatusBadge({
  status,
}: {
  status: PipelineStatus | ExecutionStatus | string;
}) {
  const s = map[status] ?? { label: status, cls: "" };
  return (
    <Badge variant="outline" className={cn("gap-1.5 font-medium", s.cls)}>
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "running" && "animate-pulse",
          status === "active" && "bg-success",
          status === "success" && "bg-success",
          status === "running" && "bg-info",
          status === "failed" && "bg-destructive",
          status === "delayed" && "bg-warning",
          status === "paused" && "bg-muted-foreground",
          status === "configuring" && "bg-info",
        )}
      />
      {s.label}
    </Badge>
  );
}
