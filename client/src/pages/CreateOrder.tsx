import { useAuth } from "@/_core/hooks/useAuth";
import L2Button from "@/components/L2Button";
import L2Card from "@/components/L2Card";
import L2Header from "@/components/L2Header";
import L2Input from "@/components/L2Input";
import L2Select from "@/components/L2Select";
import { APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { useMetaMask } from "@/hooks/useMetaMask";
import { Coins, Info, LogIn, Shield, Swords, User, Wallet, Calendar } from "lucide-react";
import { useState, useMemo } from "react";
import { Link, useLocation } from "wouter";
import { toast } from "sonner";

export default function CreateOrder() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [serverId, setServerId] = useState<string>("");
  const [type, setType] = useState<string>("items");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  // Campos especiais para Adena
  const [adenaQuantityKk, setAdenaQuantityKk] = useState("");
  const [adenaValueUsd, setAdenaValueUsd] = useState("");

  const { data: servers } = trpc.servers.list.useQuery();

  // Calcular valor por 1kk automaticamente para Adena
  const adenaValuePerKk = useMemo(() => {
    if (type === "adena" && adenaQuantityKk && adenaValueUsd) {
      const quantityNum = parseFloat(adenaQuantityKk);
      const valueNum = parseFloat(adenaValueUsd);
      if (quantityNum > 0 && valueNum > 0) {
        return valueNum / quantityNum;
      }
    }
    return 0;
  }, [type, adenaQuantityKk, adenaValueUsd]);

  // Calcular taxa apenas para tipos que não são Adena
  const { data: feeData } = trpc.orders.calculateFee.useQuery(
    {
      price:
        type !== "adena" && price
          ? Math.floor(parseFloat(price) * 100)
          : 0,
    },
    { enabled: type !== "adena" && !!price && parseFloat(price) > 0 }
  );

  const metamask = useMetaMask();
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const createOrderMutation = trpc.orders.create.useMutation({
    onSuccess: () => {
      toast.success("Ordem criada com sucesso!");
      setLocation("/my-orders");
    },
    onError: (error) => {
      toast.error(`Erro ao criar ordem: ${error.message}`);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!serverId || !title) {
      toast.error("Preencha todos os campos obrigatorios");
      return;
    }

    // Validações específicas por tipo
    if (type === "adena") {
      if (!adenaQuantityKk || !adenaValueUsd) {
        toast.error("Preencha quantidade em kk e valor total em USD");
        return;
      }
    } else {
      if (!price) {
        toast.error("Preencha o preco");
        return;
      }
    }

    if (!metamask.isConnected) {
      toast.error("Conecte sua carteira MetaMask para criar uma ordem");
      return;
    }

    try {
      setIsProcessingPayment(true);
      toast.loading("Processando pagamento de 0,10 MATIC...");

      const txHash = await metamask.sendPayment();

      if (!txHash) {
        setIsProcessingPayment(false);
        return;
      }

      let priceInCents: number;
      let qty: number;

      if (type === "adena") {
        // Para Adena, usar o valor total em USD
        priceInCents = Math.floor(parseFloat(adenaValueUsd) * 100);
        qty = Math.floor(parseFloat(adenaQuantityKk) * 1000000); // Converter kk para quantidade total
      } else {
        priceInCents = Math.floor(parseFloat(price) * 100);
        qty = parseInt(quantity) || 1;
      }

      createOrderMutation.mutate({
        serverId: parseInt(serverId),
        type: type as any,
        title,
        description: description || undefined,
        quantity: qty,
        price: priceInCents,
        imageUrl: imageUrl || undefined,
      });
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const serverOptions = servers?.map((s) => ({
    value: s.id.toString(),
    label: `${s.name} (${s.region})`,
  })) || [];

  const typeOptions = [
    { value: "items", label: "Itens" },
    { value: "adena", label: "Adena" },
    { value: "account", label: "Conta" },
  ];

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 relative">
        <div className="fixed inset-0 bg-black/40 z-0" />
        <L2Card className="max-w-md w-full relative z-10">
          <div className="text-center py-8">
            <h2 className="text-2xl font-bold text-amber-200 mb-4 uppercase">Autenticacao Necessaria</h2>
            <p className="text-slate-300 mb-6">
              Voce precisa estar logado para criar uma ordem de venda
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

      <L2Header currentPage="create-order" />

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-amber-200 mb-2 uppercase tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            Criar Ordem de Venda
          </h2>
          <p className="text-slate-400 uppercase tracking-widest text-sm">Preencha os detalhes da sua oferta</p>
        </div>

        <form onSubmit={handleSubmit}>
          <L2Card
            header={
              <div>
                <h3 className="text-lg font-bold text-amber-200 uppercase tracking-wide">Informacoes da Ordem</h3>
                <p className="text-slate-400 text-sm mt-1">Todos os campos marcados com * sao obrigatorios</p>
              </div>
            }
          >
            <div className="space-y-6">
              <L2Select
                label="Servidor *"
                options={[{ value: "", label: "Selecione o servidor" }, ...serverOptions]}
                value={serverId}
                onChange={(e) => setServerId(e.target.value)}
              />

              <L2Select
                label="Tipo de Venda *"
                options={typeOptions}
                value={type}
                onChange={(e) => setType(e.target.value)}
              />

              <L2Input
                label="Titulo *"
                placeholder="Ex: Espada +10, 100M Adena, Conta Level 85"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={200}
              />

              {type !== "adena" && (
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-amber-200 uppercase tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    Descricao
                  </label>
                  <div className="relative">
                    <div className="absolute inset-0 border-2 border-slate-700/80 bg-gradient-to-b from-slate-900/90 to-black/90 pointer-events-none" />
                    <div className="absolute inset-[2px] border border-slate-600/50 pointer-events-none" />
                    <textarea
                      placeholder="Descreva os detalhes da sua oferta..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="relative w-full px-4 py-2.5 bg-transparent text-amber-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 font-medium tracking-wide min-h-24 resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Campos específicos para Adena */}
              {type === "adena" ? (
                <>
                  <L2Input
                    label="Quantidade em kk (1kk = 1.000.000 Adena) *"
                    type="number"
                    step="0.1"
                    min="0.1"
                    placeholder="Ex: 10"
                    value={adenaQuantityKk}
                    onChange={(e) => setAdenaQuantityKk(e.target.value)}
                  />

                  <L2Input
                    label="Valor Total em USD ($) *"
                    type="number"
                    step="0.01"
                    min="0.01"
                    placeholder="Ex: 5.00"
                    value={adenaValueUsd}
                    onChange={(e) => setAdenaValueUsd(e.target.value)}
                  />

                  {/* Campo calculado - Valor por 1kk */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-amber-200 uppercase tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                      Valor por 1kk (USD) - Calculado Automaticamente
                    </label>
                    <div className="relative">
                      <div className="absolute inset-0 border-2 border-slate-700/80 bg-gradient-to-b from-slate-900/90 to-black/90 pointer-events-none" />
                      <div className="absolute inset-[2px] border border-slate-600/50 pointer-events-none" />
                      <input
                        type="text"
                        disabled
                        value={adenaValuePerKk > 0 ? `$${adenaValuePerKk.toFixed(2)}` : "$0.00"}
                        className="relative w-full px-4 py-2.5 bg-transparent text-amber-300 font-bold tracking-wide cursor-not-allowed opacity-75"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <L2Input
                    label="Quantidade *"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                  />

                  <L2Input
                    label="Preco (USD) *"
                    type="number"
                    step="0.01"
                    min="0.01"
                    placeholder="0.00"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </>
              )}

              {type !== "adena" && (
                <L2Input
                  label="URL da Imagem (opcional)"
                  type="url"
                  placeholder="https://exemplo.com/imagem.jpg"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                />
              )}

              {/* Informações de Taxa - apenas para tipos que não são Adena */}
              {type !== "adena" && feeData && (
                <div className="relative p-6 bg-gradient-to-b from-amber-900/20 to-amber-950/20 border-2 border-amber-600/30 rounded">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-amber-500 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="font-bold text-amber-200 mb-3 uppercase tracking-wide">Informacoes de Taxa</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-300">Preco do item:</span>
                          <span className="text-amber-200 font-semibold">
                            ${(parseFloat(price) || 0).toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">Taxa da plataforma:</span>
                          <span className="text-amber-200 font-semibold">
                            ${(feeData.fee / 100).toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between pt-2 border-t border-amber-600/30">
                          <span className="font-bold text-amber-200 uppercase">Total:</span>
                          <span className="text-amber-400 font-bold text-lg drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]">
                            ${(feeData.total / 100).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Informações de Adena - sem taxa */}
              {type === "adena" && (
                <div className="relative p-6 bg-gradient-to-b from-green-900/20 to-green-950/20 border-2 border-green-600/30 rounded">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-green-500 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="font-bold text-amber-200 mb-3 uppercase tracking-wide">Informacoes da Venda de Adena</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-300">Quantidade:</span>
                          <span className="text-amber-200 font-semibold">
                            {adenaQuantityKk ? `${adenaQuantityKk}kk` : "0kk"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">Valor total:</span>
                          <span className="text-amber-200 font-semibold">
                            ${adenaValueUsd || "0.00"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">Valor por 1kk:</span>
                          <span className="text-green-400 font-semibold">
                            ${adenaValuePerKk > 0 ? adenaValuePerKk.toFixed(2) : "0.00"}
                          </span>
                        </div>
                        <div className="pt-2 border-t border-green-600/30 text-xs text-slate-400 italic">
                          Nenhuma taxa de plataforma aplicada. Apenas a taxa de criacao da ordem (0,10 MATIC) sera cobrada.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="relative p-6 bg-gradient-to-b from-blue-900/20 to-blue-950/20 border-2 border-blue-600/30 rounded">
                <div className="flex items-start gap-3">
                  <Wallet className="w-5 h-5 text-blue-500 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-bold text-amber-200 mb-3 uppercase tracking-wide">Carteira MetaMask</h4>
                    {metamask.isConnected ? (
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">Status:</span>
                          <span className="text-green-400 font-semibold">Conectado</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">Carteira:</span>
                          <span className="text-amber-200 font-semibold">
                            {metamask.account?.slice(0, 6)}...{metamask.account?.slice(-4)}
                          </span>
                        </div>
                        <div className="border-t border-blue-600/30 pt-3 space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-slate-300">Custo por ordem:</span>
                            <span className="text-amber-200 font-semibold">0,10 MATIC</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-300">Validade:</span>
                            <span className="text-amber-200 font-semibold">30 dias</span>
                          </div>
                          <p className="text-xs text-slate-400 mt-2 italic">
                            Sua ordem sera automaticamente expirada apos 30 dias no mercado.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <p className="text-slate-300 text-sm">Conecte sua carteira para criar uma ordem</p>
                        <div className="bg-blue-900/30 border border-blue-600/30 rounded p-3 text-xs text-slate-300 space-y-1">
                          <p><strong>Custo:</strong> 0,10 MATIC por ordem</p>
                          <p><strong>Validade:</strong> 30 dias automaticamente</p>
                          <p>Apos 30 dias, sua ordem expirara do mercado automaticamente.</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Link href="/marketplace">
                  <L2Button type="button" variant="secondary" size="md">
                    Cancelar
                  </L2Button>
                </Link>
                {!metamask.isConnected ? (
                  <L2Button
                    type="button"
                    variant="primary"
                    size="md"
                    className="flex-1"
                    onClick={() => metamask.connect()}
                    disabled={metamask.isLoading}
                  >
                    {metamask.isLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-amber-200 border-t-transparent rounded-full animate-spin mr-2 inline-block"></div>
                        Conectando...
                      </>
                    ) : (
                      <>Conectar MetaMask</>
                    )}
                  </L2Button>
                ) : (
                  <L2Button
                    type="submit"
                    variant="primary"
                    size="md"
                    className="flex-1"
                    disabled={createOrderMutation.isPending || isProcessingPayment}
                  >
                    {createOrderMutation.isPending || isProcessingPayment ? (
                      <>
                        <div className="w-4 h-4 border-2 border-amber-200 border-t-transparent rounded-full animate-spin mr-2 inline-block"></div>
                        Processando...
                      </>
                    ) : (
                      <>Criar Ordem (0,10 MATIC)</>
                    )}
                  </L2Button>
                )}
              </div>
            </div>
          </L2Card>
        </form>
      </div>
    </div>
  );
}
