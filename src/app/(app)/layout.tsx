import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/server/actions/auth";
import { Button } from "@/components/ui/button";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-10">
        <div className="mx-auto max-w-6xl px-4 py-3 flex justify-between items-center">
          <Link
            href="/dashboard"
            className="text-xl font-bold text-emerald-400"
          >
            Conta Comigo
          </Link>
          <nav className="flex items-center  gap-4">
            <Link
              href="/dashboard"
              className="text-sm text-slate-300 hover:text-emerald-400 transition"
            >
              Dashboard
            </Link>
            <Link
              href="/dashboard/accounts"
              className="text-sm text-slate-300 hover:text-emerald-400 transition"
            >
              Contas
            </Link>
            <span className="text-m text-slate-500 hidden md:inline">
              {user?.email}
            </span>
            <form action={logout}>
              <Button
                variant="outline"
                size="sm"
                className="text-slate-300 border-slate-700"
              >
                Sair
              </Button>
            </form>
          </nav>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
