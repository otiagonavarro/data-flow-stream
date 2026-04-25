import { createFileRoute, Link } from "@tanstack/react-router";
import { Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Entrar — DataFlow Manager" }] }),
  component: Login,
});

function Login() {
  return (
    <AuthShell title="Bem-vindo de volta" subtitle="Acesse seu workspace para continuar.">
      <form className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">E-mail corporativo</Label>
          <Input id="email" type="email" placeholder="voce@empresa.com" />
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Senha</Label>
            <Link to="/forgot-password" className="text-xs text-primary hover:underline">
              Esqueci minha senha
            </Link>
          </div>
          <Input id="password" type="password" placeholder="••••••••" />
        </div>
        <Link to="/app" className="block">
          <Button className="w-full" type="button">Entrar</Button>
        </Link>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Não tem conta?{" "}
        <Link to="/signup" className="font-medium text-primary hover:underline">
          Criar conta
        </Link>
      </p>
    </AuthShell>
  );
}

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <div className="relative hidden bg-gradient-hero md:block">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,oklch(0.7_0.18_240/0.35),transparent_60%)]" />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 backdrop-blur">
              <Workflow className="h-5 w-5" />
            </div>
            <span className="font-semibold">DataFlow Manager</span>
          </Link>
          <div>
            <blockquote className="text-2xl font-medium leading-snug">
              "Reduzimos em 80% o tempo para colocar uma nova fonte de dados em
              produção. Visibilidade ponta a ponta."
            </blockquote>
            <div className="mt-4 text-sm text-white/70">
              Marina Silva · Head of Data, Acme Co.
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center bg-background px-6 py-12">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
