import { useState, useCallback, useEffect } from "react";
import { BrowserProvider, parseEther } from "ethers";
import { toast } from "sonner";

declare global {
  interface Window {
    ethereum?: any;
  }
}

const POLYGON_CHAIN_ID = 137;
const POLYGON_RPC = "https://polygon-rpc.com";
const RECIPIENT_ADDRESS = "0x7f80881a0420c6e5c94fa935fc4c3ebc8c6bb918";
const PAYMENT_AMOUNT = "0.10";
const ORDER_VALIDITY_DAYS = 30;

export interface MetaMaskState {
  isConnected: boolean;
  account: string | null;
  chainId: number | null;
  balance: string | null;
  isLoading: boolean;
  error: string | null;
}

export function useMetaMask() {
  const [state, setState] = useState<MetaMaskState>({
    isConnected: false,
    account: null,
    chainId: null,
    balance: null,
    isLoading: false,
    error: null,
  });

  const isMetaMaskInstalled = useCallback(() => {
    return typeof window !== "undefined" && window.ethereum !== undefined;
  }, []);

  const connect = useCallback(async () => {
    if (!isMetaMaskInstalled()) {
      setState((prev) => ({
        ...prev,
        error: "MetaMask nao esta instalado",
      }));
      toast.error("MetaMask nao esta instalado");
      return false;
    }

    try {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));

      const provider = new BrowserProvider(window.ethereum!);
      const accounts = await provider.send("eth_requestAccounts", []);

      if (accounts.length === 0) {
        throw new Error("Nenhuma conta disponivel");
      }

      const account = accounts[0];
      const network = await provider.getNetwork();
      const balance = await provider.getBalance(account);

      setState((prev) => ({
        ...prev,
        isConnected: true,
        account,
        chainId: Number(network.chainId),
        balance: balance.toString(),
        isLoading: false,
      }));

      toast.success(`Conectado: ${account.slice(0, 6)}...${account.slice(-4)}`);
      return true;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Erro ao conectar";
      setState((prev) => ({
        ...prev,
        error: errorMessage,
        isLoading: false,
      }));
      toast.error(`Erro: ${errorMessage}`);
      return false;
    }
  }, [isMetaMaskInstalled]);

  const disconnect = useCallback(() => {
    setState({
      isConnected: false,
      account: null,
      chainId: null,
      balance: null,
      isLoading: false,
      error: null,
    });
    toast.success("Desconectado");
  }, []);

  const sendPayment = useCallback(async (): Promise<string | null> => {
    if (!isMetaMaskInstalled()) {
      toast.error("MetaMask nao esta instalado");
      return null;
    }

    if (!state.isConnected || !state.account) {
      toast.error("Conecte sua carteira primeiro");
      return null;
    }

    try {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));

      const provider = new BrowserProvider(window.ethereum!);
      const signer = await provider.getSigner();

      const network = await provider.getNetwork();
      if (Number(network.chainId) !== POLYGON_CHAIN_ID) {
        try {
          await window.ethereum.request({
            method: "wallet_switchEthereumChain",
            params: [{ chainId: "0x89" }],
          });
        } catch (switchError: any) {
          if (switchError.code === 4902) {
            await window.ethereum.request({
              method: "wallet_addEthereumChain",
              params: [
                {
                  chainId: "0x89",
                  chainName: "Polygon",
                  rpcUrls: [POLYGON_RPC],
                  nativeCurrency: {
                    name: "MATIC",
                    symbol: "MATIC",
                    decimals: 18,
                  },
                  blockExplorerUrls: ["https://polygonscan.com"],
                },
              ],
            });
          } else {
            throw switchError;
          }
        }
      }

      const tx = await signer.sendTransaction({
        to: RECIPIENT_ADDRESS,
        value: parseEther(PAYMENT_AMOUNT),
      });

      toast.loading(`Processando: ${tx.hash.slice(0, 10)}...`);

      const receipt = await tx.wait();

      if (receipt && receipt.status === 1) {
        setState((prev) => ({ ...prev, isLoading: false }));
        toast.success(`Pagamento confirmado! Hash: ${tx.hash.slice(0, 10)}...`);
        return tx.hash;
      } else {
        throw new Error("Transacao falhou");
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Erro ao enviar pagamento";
      setState((prev) => ({
        ...prev,
        error: errorMessage,
        isLoading: false,
      }));
      toast.error(`Erro: ${errorMessage}`);
      return null;
    }
  }, [state.isConnected, state.account, isMetaMaskInstalled]);

  useEffect(() => {
    if (!isMetaMaskInstalled() || !window.ethereum) return;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        disconnect();
      } else if (accounts[0] !== state.account) {
        setState((prev) => ({
          ...prev,
          account: accounts[0],
        }));
      }
    };

    const handleChainChanged = (chainId: string) => {
      setState((prev) => ({
        ...prev,
        chainId: parseInt(chainId, 16),
      }));
    };

    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);

    return () => {
      window.ethereum?.removeListener("accountsChanged", handleAccountsChanged);
      window.ethereum?.removeListener("chainChanged", handleChainChanged);
    };
  }, [state.account, isMetaMaskInstalled, disconnect]);

  return {
    ...state,
    connect,
    disconnect,
    sendPayment,
    isMetaMaskInstalled: isMetaMaskInstalled(),
  };
}
