import { useAuth } from "@/_core/hooks/useAuth";
import L2Button from "@/components/L2Button";
import L2Card from "@/components/L2Card";
import L2Header from "@/components/L2Header";
import { APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Coins, Shield, Swords, Sparkles, LogIn, User, Menu } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();
  const { data: orders, isLoading: ordersLoading } = trpc.orders.list.useQuery({});

  return (
    <div className="min-h-screen relative">
      {/* Background overlay */}
      <div className="fixed inset-0 bg-black/40 z-0" />

      {/* Header */}
      <L2Header currentPage="home" />

      {/* Hero Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-block mb-8 px-6 py-3 bg-gradient-to-b from-amber-900/80 to-amber-950/80 border-2 border-amber-600/50 rounded-sm shadow-lg shadow-amber-900/50">
              <span className="text-amber-200 font-bold text-sm flex items-center gap-2 uppercase tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                <Sparkles className="w-5 h-5" />
                Marketplace Oficial de Lineage 2
              </span>
            </div>
            
            {/* Title */}
            <h2 className="text-6xl md:text-7xl font-bold text-amber-100 mb-6 leading-tight drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)] uppercase tracking-wide">
              Compre e Venda com
              <span className="text-amber-400 block mt-3 drop-shadow-[0_0_20px_rgba(251,191,36,0.5)]">
                Segurança e Confiança
              </span>
            </h2>
            
            <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              O marketplace definitivo para jogadores de Lineage 2. Negocie itens raros, adena e contas
              com total segurança em todos os servidores.
            </p>

            <div className="flex gap-4 justify-center flex-wrap">
              {isAuthenticated ? (
                <>
                  <Link href="/marketplace">
                    <L2Button size="lg" variant="primary">
                      <Sparkles className="w-5 h-5 mr-2 inline" />
                      Explorar Ofertas
                    </L2Button>
                  </Link>
                  <Link href="/create-order">
                    <L2Button size="lg" variant="secondary">
                      <Coins className="w-5 h-5 mr-2 inline" />
                      Vender Agora
                    </L2Button>
                  </Link>
                </>
              ) : (
                <a href={getLoginUrl()}>
                  <L2Button size="lg" variant="primary">
                    <LogIn className="w-5 h-5 mr-2 inline" />
                    Começar Agora
                  </L2Button>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            <L2Card
              header={
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-amber-900 rounded border border-amber-500/50 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-amber-50" />
                  </div>
                  <h3 className="text-lg font-bold text-amber-200 uppercase tracking-wide">
                    Transações Seguras
                  </h3>
                </div>
              }
            >
              <p className="text-slate-300 leading-relaxed">
                Sistema de taxas transparente e proteção para compradores e vendedores
              </p>
            </L2Card>

            <L2Card
              header={
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-900 rounded border border-blue-500/50 flex items-center justify-center">
                    <Swords className="w-6 h-6 text-blue-50" />
                  </div>
                  <h3 className="text-lg font-bold text-amber-200 uppercase tracking-wide">
                    Todos os Servidores
                  </h3>
                </div>
              }
            >
              <p className="text-slate-300 leading-relaxed">
                Suporte para servidores oficiais e privados de Lineage 2
              </p>
            </L2Card>

            <L2Card
              header={
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-900 rounded border border-purple-500/50 flex items-center justify-center">
                    <Coins className="w-6 h-6 text-purple-50" />
                  </div>
                  <h3 className="text-lg font-bold text-amber-200 uppercase tracking-wide">
                    Taxas Justas
                  </h3>
                </div>
              }
            >
              <p className="text-slate-300 leading-relaxed">
                10% para vendas acima de $100, taxa fixa de $10 abaixo disso
              </p>
            </L2Card>
          </div>
        </div>
      </section>

      {/* Recent Orders Preview */}
      {orders && orders.length > 0 && (
        <section className="relative z-10 py-16 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-10">
              <h3 className="text-4xl font-bold text-amber-200 mb-3 uppercase tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                Ofertas Recentes
              </h3>
              <p className="text-slate-400 uppercase tracking-widest text-sm">Confira as últimas ofertas disponíveis</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {orders.slice(0, 6).map((order) => (
                <L2Card
                  key={order.id}
                  header={
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="text-amber-200 font-bold text-lg mb-1">{order.title}</h4>
                        <p className="text-slate-400 text-sm">
                          {order.type === "items" && "🗡️ Item"}
                          {order.type === "adena" && "💰 Adena"}
                          {order.type === "account" && "👤 Conta"}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]">
                          ${(order.price / 100).toFixed(2)}
                        </div>
                      </div>
                    </div>
                  }
                  footer={
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-400">Qtd: {order.quantity}</span>
                      <Link href="/marketplace">
                        <L2Button size="sm" variant="primary">
                          Ver Detalhes
                        </L2Button>
                      </Link>
                    </div>
                  }
                >
                  {order.description && (
                    <p className="text-sm text-slate-300 line-clamp-2">
                      {order.description}
                    </p>
                  )}
                </L2Card>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link href="/marketplace">
                <L2Button size="lg" variant="secondary">
                  Ver Todas as Ofertas
                </L2Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="relative z-10 border-t-2 border-amber-600/30 bg-gradient-to-t from-black/95 via-slate-950/95 to-slate-900/95 py-8 mt-20">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-600/50 to-transparent" />
        <div className="container mx-auto px-4 text-center relative">
          <p className="text-slate-400 text-sm">
            © 2025 {APP_TITLE}. Marketplace nao oficial de Lineage 2.
          </p>
          <p className="text-xs text-slate-500 mt-2">
            Todos os direitos de Lineage 2 pertencem aos seus respectivos proprietarios.
          </p>
        </div>
      </footer>
    </div>
  );
}
