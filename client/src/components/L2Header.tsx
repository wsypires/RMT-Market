import { useAuth } from "@/_core/hooks/useAuth";
import { useMetaMask } from "@/hooks/useMetaMask";
import { APP_TITLE, getLoginUrl } from "@/const";
import L2Button from "./L2Button";
import MetaMaskIcon from "./MetaMaskIcon";
import { Coins, LogIn, Shield, Swords, User, Wallet, LogOut } from "lucide-react";
import { Link } from "wouter";

interface L2HeaderProps {
  currentPage?: "home" | "marketplace" | "create-order" | "my-orders";
}

export default function L2Header({ currentPage }: L2HeaderProps) {
  const { user, isAuthenticated, logout } = useAuth();
  const metamask = useMetaMask();

  return (
    <header className="relative z-50 border-b-2 border-amber-600/30 bg-gradient-to-b from-slate-900/95 via-slate-950/95 to-black/95 shadow-2xl">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-900/10 to-transparent" />
      <div className="container mx-auto px-4 py-4 relative">
        <div className="flex items-center justify-between gap-6">
          {/* Logo Section */}
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer group flex-shrink-0">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-900 rounded border-2 border-amber-500/50 flex items-center justify-center shadow-lg shadow-amber-900/50 group-hover:shadow-xl group-hover:shadow-amber-900/70 transition-all">
                <Swords className="w-7 h-7 text-amber-50 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold text-amber-200 tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] uppercase leading-tight">
                  {APP_TITLE}
                </h1>
                <p className="text-xs text-slate-400 uppercase tracking-widest">Trade Market</p>
              </div>
            </div>
          </Link>

          {/* Navigation Section - Center */}
          {isAuthenticated && (
            <nav className="hidden md:flex items-center gap-2 flex-1 justify-center">
              <Link href="/marketplace">
                <L2Button
                  variant={currentPage === "marketplace" ? "primary" : "dark"}
                  size="sm"
                  className="whitespace-nowrap"
                >
                  Marketplace
                </L2Button>
              </Link>
              <Link href="/my-orders">
                <L2Button
                  variant={currentPage === "my-orders" ? "primary" : "dark"}
                  size="sm"
                  className="whitespace-nowrap"
                >
                  <Shield className="w-4 h-4 mr-1 inline" />
                  Ordens
                </L2Button>
              </Link>
              <Link href="/create-order">
                <L2Button
                  variant={currentPage === "create-order" ? "primary" : "dark"}
                  size="sm"
                  className="whitespace-nowrap"
                >
                  <Coins className="w-4 h-4 mr-1 inline" />
                  Vender
                </L2Button>
              </Link>
            </nav>
          )}

          {/* Right Section - MetaMask + User */}
          <div className="flex items-center gap-2 ml-auto flex-shrink-0">
            {/* MetaMask Connection Button */}
            {isAuthenticated && (
              <>
                {!metamask.isConnected ? (
                  <L2Button
                    variant="primary"
                    size="sm"
                    onClick={() => metamask.connect()}
                    disabled={metamask.isLoading}
                    className="whitespace-nowrap"
                  >
                    {metamask.isLoading ? "Conectando..." : "MetaMask"}
                  </L2Button>
                ) : (
                  <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-gradient-to-b from-orange-800/40 to-orange-900/40 rounded border border-orange-600/50 shadow-inner">
                    <MetaMaskIcon className="w-4 h-4 text-orange-400" />
                    <span className="text-xs text-orange-400 font-semibold uppercase truncate max-w-[120px]">
                      {metamask.account?.slice(0, 6)}...{metamask.account?.slice(-4)}
                    </span>
                  </div>
                )}
              </>
            )}

            {/* User Info / Login */}
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-gradient-to-b from-slate-800 to-slate-900 rounded border border-slate-700/80 shadow-inner">
                  <User className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <span className="text-xs text-amber-200 font-semibold truncate max-w-[140px]">
                    {user?.name || "Jogador"}
                  </span>
                </div>
                <button
                  onClick={() => logout()}
                  className="p-2 hover:bg-slate-800/50 rounded transition-colors flex-shrink-0"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4 text-slate-400 hover:text-amber-400" />
                </button>
              </div>
            ) : (
              <a href={getLoginUrl()}>
                <L2Button variant="primary" size="sm" className="whitespace-nowrap">
                  <LogIn className="w-4 h-4 mr-1 inline" />
                  Entrar
                </L2Button>
              </a>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        {isAuthenticated && (
          <nav className="md:hidden flex items-center gap-2 mt-3 overflow-x-auto pb-2">
            <Link href="/marketplace">
              <L2Button
                variant={currentPage === "marketplace" ? "primary" : "dark"}
                size="sm"
                className="whitespace-nowrap text-xs"
              >
                Marketplace
              </L2Button>
            </Link>
            <Link href="/my-orders">
              <L2Button
                variant={currentPage === "my-orders" ? "primary" : "dark"}
                size="sm"
                className="whitespace-nowrap text-xs"
              >
                Ordens
              </L2Button>
            </Link>
            <Link href="/create-order">
              <L2Button
                variant={currentPage === "create-order" ? "primary" : "dark"}
                size="sm"
                className="whitespace-nowrap text-xs"
              >
                Vender
              </L2Button>
            </Link>
          </nav>
        )}
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-600/50 to-transparent" />
    </header>
  );
}
