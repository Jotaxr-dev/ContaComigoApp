import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent } from "@/components/ui/card";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="p-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold text-emerald-400 mb-2">
          Olá, {user?.user_metadata?.name || user?.email}
        </h1>
        <p className="text-slate-400 mb-8">
          Bem-vindo ao seu painel financeiro
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <Link href="/dashboard/accounts">
            <Card className="bg-slate-900 border-slate-800 hover:border-emerald-500 transition cursor-pointer">
              <CardContent className="p-6">
                <p className="text-2xl mb-2">💳</p>
                <p className="font-semibold">Contas</p>
                <p className="text-sm text-slate-400">Gerenciar carteiras</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
