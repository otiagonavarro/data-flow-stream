import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthShell } from "./login";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Recuperar senha — DataFlow Manager" }] }),
  component: Forgot,
});

function Forgot() {
  return (
    <AuthShell title="Recuperar senha" subtitle="Enviaremos um link de redefinição por e-mail.">
      <form className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">E-mail</Label>
          <Input id="email" type="email" placeholder="voce@empresa.com" />
        </div>
        <Button className="w-full" type="button">Enviar link</Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Lembrou?{" "}
        <Link to="/login" className="font-medium text-primary hover:underline">
          Voltar ao login
        </Link>
      </p>
    </AuthShell>
  );
}
