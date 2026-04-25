import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Copy, Plus } from "lucide-react";

export const Route = createFileRoute("/app/settings")({
  head: () => ({ meta: [{ title: "Configurações — DataFlow Manager" }] }),
  component: Settings,
});

const users = [
  { name: "Marina Silva", email: "marina@acme.io", role: "Owner" },
  { name: "Lucas Pereira", email: "lucas@acme.io", role: "Admin" },
  { name: "Bia Tavares", email: "bia@acme.io", role: "Editor" },
  { name: "Ravi Costa", email: "ravi@acme.io", role: "Viewer" },
];

function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Configurações</h1>
        <p className="text-sm text-muted-foreground">
          Gerencie usuários, organização, tokens e integrações.
        </p>
      </div>

      <Tabs defaultValue="org">
        <TabsList>
          <TabsTrigger value="org">Organização</TabsTrigger>
          <TabsTrigger value="users">Usuários</TabsTrigger>
          <TabsTrigger value="tokens">Tokens de API</TabsTrigger>
          <TabsTrigger value="notifs">Notificações</TabsTrigger>
        </TabsList>

        <TabsContent value="org">
          <Card>
            <CardHeader><CardTitle className="text-base">Workspace</CardTitle></CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1.5"><Label>Nome da organização</Label><Input defaultValue="Acme Data Co." /></div>
              <div className="space-y-1.5"><Label>Slug</Label><Input defaultValue="acme-data" /></div>
              <div className="space-y-1.5"><Label>Workspace padrão</Label><Input defaultValue="production" /></div>
              <div className="space-y-1.5"><Label>Fuso horário</Label><Input defaultValue="America/Sao_Paulo" /></div>
              <div className="md:col-span-2 flex justify-end"><Button>Salvar alterações</Button></div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="text-base">Usuários e permissões</CardTitle>
              <Button size="sm" className="gap-2"><Plus className="h-4 w-4" /> Convidar</Button>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader><TableRow><TableHead>Usuário</TableHead><TableHead>E-mail</TableHead><TableHead>Permissão</TableHead></TableRow></TableHeader>
                <TableBody>
                  {users.map((u) => (
                    <TableRow key={u.email}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-7 w-7"><AvatarFallback className="text-xs">{u.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback></Avatar>
                          <span className="font-medium">{u.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{u.email}</TableCell>
                      <TableCell><Badge variant="outline">{u.role}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tokens">
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="text-base">Tokens de API</CardTitle>
              <Button size="sm" className="gap-2"><Plus className="h-4 w-4" /> Novo token</Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: "CI/CD pipeline", token: "df_live_***************a92f", created: "há 12 dias" },
                { name: "Looker Studio", token: "df_live_***************77b1", created: "há 2 meses" },
              ].map((t) => (
                <div key={t.name} className="flex items-center justify-between rounded-md border p-3">
                  <div>
                    <div className="font-medium">{t.name}</div>
                    <div className="font-mono text-xs text-muted-foreground">{t.token} · criado {t.created}</div>
                  </div>
                  <Button variant="outline" size="sm" className="gap-2"><Copy className="h-3.5 w-3.5" /> Copiar</Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifs">
          <Card>
            <CardHeader><CardTitle className="text-base">Preferências de notificação</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {["Falhas em pipelines", "Atrasos de SLA", "Aumento de erros", "Novos usuários", "Mudanças de schema"].map((n) => (
                <label key={n} className="flex items-center justify-between rounded-md border p-3 text-sm">
                  <span>{n}</span>
                  <input type="checkbox" defaultChecked className="h-4 w-4" />
                </label>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
