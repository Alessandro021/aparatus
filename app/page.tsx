import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-3">
      <Input type="text" placeholder="Nome" />
      <Button>Confirmar</Button>
    </div>
  );
}
