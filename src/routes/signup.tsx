import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthShell } from "./login";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Criar conta — DataFlow Manager" }] }),
  component: Signup,
});

function Signup() {
  return (
    <AuthShell title="Crie sua organização" subtitle="14 dias grátis. Sem cartão de crédito.">
      <form className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="org">Nome da organização</Label>
          <Input id="org" placeholder="Acme Data Co." />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="name">Seu nome</Label>
          <Input id="name" placeholder="Marina Silva" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">E-mail corporativo</Label>
          <Input id="email" type="email" placeholder="voce@empresa.com" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="pwd">Senha</Label>
          <Input id="pwd" type="password" />
        </div>
        <Link to="/app" className="block">
          <Button className="w-full" type="button">Criar workspace</Button>
        </Link>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Já tem conta?{" "}
        <Link to="/login" className="font-medium text-primary hover:underline">
          Entrar
        </Link>
      </p>
    </AuthShell>
  );
}
