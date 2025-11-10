import { useAuth } from "@/_core/hooks/useAuth";
import L2Button from "@/components/L2Button";
import L2Card from "@/components/L2Card";
import L2Header from "@/components/L2Header";
import L2Input from "@/components/L2Input";
import L2Select from "@/components/L2Select";
import { APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Coins, Filter, LogIn, Search, Shield, Swords, User, X } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export default function Marketplace() {
  const { user, isAuthenticated } = useAuth();
  const [serverFilter, setServerFilter] = useState<string>("");
  const [typeFilter, setTypeFilter] = useState<string>("");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");

  const { data: servers } = trpc.servers.list.useQuery();
  const { data: orders, isLoading } = trpc.orders.list.useQuery({
    serverId: serverFilter && serverFilter !== "all" ? parseInt(serverFilter) : undefined,
    type: typeFilter && typeFilter !== "all" ? (typeFilter as any) : undefined,
    minPrice: minPrice ? Math.floor(parseFloat(minPrice) * 100) : undefined,
    maxPrice: maxPrice ? Math.floor(parseFloat(maxPrice) * 100) : undefined,
  });

  const clearFilters = () => {
    setServerFilter("");
    setTypeFilter("");
    setMinPrice("");
    setMaxPrice("");
  };

  const serverOptions = [
    { value: "all", label: "Todos os servidores" },
    ...(servers?.map((s) => ({ value: s.id.toString(), label: `${s.name} (${s.region})` })) || []),
  ];

  const typeOptions = [
    { value: "all", label: "Todos os tipos" },
    { value: "items", label: "🗡️ Itens" },
    { value: "adena", label: "💰 Adena" },
    { value: "account", label: "👤 Conta" },
  ];

  return (
    <div className="min-h-screen relative">
      {/* Background overlay */}
      <div className="fixed inset-0 bg-black/40 z-0" />

      {/* Header */}
      <L2Header currentPage="marketplace" />

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-8 mt-4">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-amber-200 mb-2 uppercase tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            Marketplace
          </h2>
          <p className="text-slate-400 uppercase tracking-widest text-sm">Explore todas as ofertas disponíveis</p>
        </div>

        {/* Filters */}
        <L2Card
          header={
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-amber-500" />
              <h3 className="text-lg font-bold text-amber-200 uppercase tracking-wide">Filtros</h3>
            </div>
          }
          className="mb-8"
        >
          <div className="grid md:grid-cols-4 gap-4">
            <L2Select
              label="Servidor"
              options={serverOptions}
              value={serverFilter}
              onChange={(e) => setServerFilter(e.target.value)}
            />

            <L2Select
              label="Tipo"
              options={typeOptions}
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            />

            <L2Input
              label="Preço Mínimo ($)"
              type="number"
              placeholder="0.00"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />

            <L2Input
              label="Preço Máximo ($)"
              type="number"
              placeholder="1000.00"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>

          <div className="mt-6">
            <L2Button variant="secondary" size="sm" onClick={clearFilters}>
              <X className="w-4 h-4 mr-2 inline" />
              Limpar Filtros
            </L2Button>
          </div>
        </L2Card>

        {/* Orders Grid */}
        {isLoading ? (
          <div className="text-center py-20">
            <div className="inline-block w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-slate-400 mt-4 uppercase tracking-wide">Carregando ofertas...</p>
          </div>
        ) : orders && orders.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((order) => {
              const server = servers?.find((s) => s.id === order.serverId);
              return (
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
                          {server && ` • ${server.name}`}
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
                      <L2Button size="sm" variant="primary">
                        Negociar
                      </L2Button>
                    </div>
                  }
                >
                  {order.description && (
                    <p className="text-sm text-slate-300 line-clamp-2">
                      {order.description}
                    </p>
                  )}
                </L2Card>
              );
            })}
          </div>
        ) : (
          <L2Card>
            <div className="py-20 text-center">
              <Search className="w-16 h-16 text-slate-600 mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold text-amber-200 mb-2 uppercase">Nenhuma oferta encontrada</h3>
              <p className="text-slate-400 mb-6">
                Tente ajustar os filtros ou seja o primeiro a criar uma oferta!
              </p>
              {isAuthenticated && (
                <Link href="/create-order">
                  <L2Button variant="primary">
                    <Coins className="w-4 h-4 mr-2 inline" />
                    Criar Primeira Ordem
                  </L2Button>
                </Link>
              )}
            </div>
          </L2Card>
        )}
      </div>
    </div>
  );
}
