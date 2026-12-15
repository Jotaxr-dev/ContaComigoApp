import Link from "next/link";
import { getAccounts, createAccount } from "@/server/actions/accounts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AccountsPage() {
  const accounts = await getAccounts();

  return (
    <div className="p-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/dashboard"
          className="text-sm text-slate-400 hover:text-emerald-400 mb-4 inline-block"
        >
          ← Voltar para o Dashboard
        </Link>

        <h1 className="text-3xl font-bold text-emerald-400 mb-6">
          Minhas Contas
        </h1>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Lista de Contas */}
          <div className="space-y-3">
            <h2 className="text-lg font-semibold">Contas Cadastradas</h2>
            {accounts.length === 0 ? (
              <p className="text-slate-400">
                Nenhuma conta ainda. Crie a primeira!
              </p>
            ) : (
              accounts.map((acc) => (
                <Card key={acc.id} className="bg-slate-900 border-slate-800">
                  <CardContent className="p-4 flex justify-between items-center">
                    <div>
                      <p className="font-semibold">{acc.name}</p>
                      <p className="text-xs text-slate-400">{acc.type}</p>
                    </div>
                    <p className="font-mono text-emerald-400">
                      {acc.currency} {Number(acc.balance).toFixed(2)}
                    </p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Formulário Nova Conta */}
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-emerald-400">Nova Conta</CardTitle>
            </CardHeader>
            <CardContent>
              <form action={createAccount} className="space-y-3">
                <div>
                  <Label>Nome</Label>
                  <Input
                    name="name"
                    required
                    className="bg-slate-800 border-slate-700"
                    placeholder="Ex: Nubank"
                  />
                </div>
                <div>
                  <Label>Tipo</Label>
                  <select
                    name="type"
                    className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                    required
                  >
                    <option value="BANK">Conta Bancária</option>
                    <option value="CASH">Carteira</option>
                    <option value="CREDIT_CARD">Cartão de Crédito</option>
                    <option value="INVESTMENT">Investimento</option>
                  </select>
                </div>
                <div>
                  <Label>Moeda</Label>
                  <select
                    name="currency"
                    className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
                  >
                    <option value="BRL">Real (R$)</option>
                    <option value="USD">Dólar (US$)</option>
                    <option value="EUR">Euro (€)</option>
                  </select>
                </div>
                <div>
                  <Label>Saldo Inicial</Label>
                  <Input
                    name="balance"
                    type="number"
                    step="0.01"
                    defaultValue="0"
                    className="bg-slate-800 border-slate-700"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-500"
                >
                  Criar Conta
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
