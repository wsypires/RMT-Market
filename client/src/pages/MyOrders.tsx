import { useAuth } from "@/_core/hooks/useAuth";
import L2Button from "@/components/L2Button";
import L2Card from "@/components/L2Card";
import L2Header from "@/components/L2Header";
import { APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Coins, LogIn, Shield, Swords, User, X, CheckCircle } from "lucide-react";
import { Link } from "wouter";
import { toast } from "sonner";

export default function MyOrders() {
  const { user, isAuthenticated } = useAuth();
  const utils = trpc.useUtils();

  const { data: orders, isLoading } = trpc.orders.myOrders.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const { data: servers } = trpc.servers.list.useQuery();

  const updateStatusMutation = trpc.orders.updateStatus.useMutation({
    onSuccess: () => {
      toast.success("Status atualizado com sucesso!");
      utils.orders.myOrders.invalidate();
    },
    onError: (error) => {
      toast.error(`Erro ao atualizar status: ${error.message}`);
    },
  });

  const handleCancelOrder = (orderId: number) => {
    if (confirm("Tem certeza que deseja cancelar esta ordem?")) {
      updateStatusMutation.mutate({ orderId, status: "cancelled" });
    }
  };

  const handleMarkAsSold = (orderId: number) => {
    if (confirm("Marcar esta ordem como vendida?")) {
      updateStatusMutation.mutate({ orderId, status: "sold" });
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 relative">
        <div className="fixed inset-0 bg-black/40 z-0" />
        <L2Card className="max-w-md w-full relative z-10">
          <div className="text-center py-8">
            <h2 className="text-2xl font-bold text-amber-200 mb-4 uppercase">Autenticacao Necessaria</h2>
            <p className="text-slate-300 mb-6">
              Você precisa estar logado para ver suas ordens
            </p>
            <a href={getLoginUrl()}>
              <L2Button variant="primary" size="lg">
                <LogIn className="w-4 h-4 mr-2 inline" />
                Fazer Login
              </L2Button>
            </a>
          </div>
        </L2Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 bg-black/40 z-0" />

      {/* Header */}
      <L2Header currentPage="my-orders" />

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-8 mt-4">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-amber-200 mb-2 uppercase tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            Minhas Ordens
          </h2>
          <p className="text-slate-400 uppercase tracking-widest text-sm">Gerencie suas ofertas de venda</p>
        </div>

        {isLoading ? (
          <div className="text-center py-20">
            <div className="inline-block w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-slate-400 mt-4 uppercase tracking-wide">Carregando suas ordens...</p>
          </div>
        ) : orders && orders.length > 0 ? (
          <div className="space-y-4">
            {orders.map((order) => {
              const server = servers?.find((s) => s.id === order.serverId);
              
              const statusConfig = {
                active: {
                  bg: "from-green-900/40 to-green-950/40",
                  border: "border-green-600/50",
                  text: "text-green-400",
                  label: "Ativa",
                },
                sold: {
                  bg: "from-blue-900/40 to-blue-950/40",
                  border: "border-blue-600/50",
                  text: "text-blue-400",
                  label: "Vendida",
                },
                cancelled: {
                  bg: "from-red-900/40 to-red-950/40",
                  border: "border-red-600/50",
                  text: "text-red-400",
                  label: "Cancelada",
                },
              };

              const config = statusConfig[order.status];

              return (
                <L2Card
                  key={order.id}
                  header={
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-amber-200 font-bold text-xl">{order.title}</h4>
                          <span
                            className={`px-3 py-1 rounded text-xs font-bold uppercase tracking-wider border-2 bg-gradient-to-b ${config.bg} ${config.border} ${config.text}`}
                          >
                            {config.label}
                          </span>
                        </div>
                        <p className="text-slate-400 text-sm">
                          {order.type === "items" && "🗡️ Item"}
                          {order.type === "adena" && "💰 Adena"}
                          {order.type === "account" && "👤 Conta"}
                          {server && ` • ${server.name} (${server.region})`}
                          {" • "}
                          Quantidade: {order.quantity}
                        </p>
                        {order.description && (
                          <p className="text-sm text-slate-300 mt-2">{order.description}</p>
                        )}
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-3xl font-bold text-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]">
                          ${(order.price / 100).toFixed(2)}
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          {new Date(order.createdAt).toLocaleDateString("pt-BR")}
                        </div>
                      </div>
                    </div>
                  }
                  footer={
                    order.status === "active" ? (
                      <div className="flex gap-3">
                        <L2Button
                          size="sm"
                          variant="primary"
                          onClick={() => handleMarkAsSold(order.id)}
                          disabled={updateStatusMutation.isPending}
                        >
                          <CheckCircle className="w-4 h-4 mr-2 inline" />
                          Marcar como Vendida
                        </L2Button>
                        <L2Button
                          size="sm"
                          variant="secondary"
                          onClick={() => handleCancelOrder(order.id)}
                          disabled={updateStatusMutation.isPending}
                        >
                          <X className="w-4 h-4 mr-2 inline" />
                          Cancelar Ordem
                        </L2Button>
                      </div>
                    ) : null
                  }
                >
                  {/* Empty content area */}
                </L2Card>
              );
            })}
          </div>
        ) : (
          <L2Card>
            <div className="py-20 text-center">
              <Shield className="w-16 h-16 text-slate-600 mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold text-amber-200 mb-2 uppercase">Nenhuma ordem criada</h3>
              <p className="text-slate-400 mb-6">
                Você ainda não criou nenhuma ordem de venda. Comece agora!
              </p>
              <Link href="/create-order">
                <L2Button variant="primary">
                  <Coins className="w-4 h-4 mr-2 inline" />
                  Criar Primeira Ordem
                </L2Button>
              </Link>
            </div>
          </L2Card>
        )}
      </div>
    </div>
  );
}
