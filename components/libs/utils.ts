import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const TABS = ["Crypto to cash", "Cash to crypto", "Crypto to fiat loan"] as const;

export const CHAINS = [
  { value: "ETH", label: "ETH", img: "/eth_icon.svg" },
  { value: "USDT-CELO", label: "USDT - CELO", img: "/celo.svg" },
  { value: "USDT-TON", label: "USDT - TON", img: "/ton.svg" },
  { value: "USDT-BNB", label: "USDT - BNB", img: "/bnb.svg" },
];

export const CURRENCY = [
  { value: "NGN", label: "NGN", img: "/nigeriaFlag.svg" },
];

export const WALLETS = [
  { value: "metamask", label: "Metamask", img: "/metamask.svg" },
  { value: "rainbow", label: "Rainbow", img: "/rainbowkit.png" },
  { value: "walletconnect", label: "WalletConnect", img: "/walletconnect.svg" },
  { value: "other", label: "Other Crypto Wallets", img: "/wallet.svg" },
];
