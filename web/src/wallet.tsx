import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getQorexNative, isQorexInstalled } from "@qorechain/qorex-types";

/**
 * One wallet connection for the whole page, through the QoreX browser wallet.
 * The same file lives in Desk, Steward and Rail. The sidebar reads it, and so can any page.
 * Nothing is signed here: connecting only asks QoreX for the address, and the balance is a public chain read.
 */
export const CHAIN_ID = "qorechain-diana";
const STORED = "veilbooks.wallet";
const WATCHED = "veilbooks.watch";

export interface WalletValue {
  address: string | null;
  /** e.g. "95.25 QOR", or null before the first read. */
  balance: string | null;
  /** True when the address was pasted to look at, not connected through QoreX. Nothing can be signed. */
  viewOnly: boolean;
  installed: boolean;
  busy: boolean;
  error: string;
  connect: () => Promise<void>;
  disconnect: () => void;
  /** Look at an address read-only: shows its balance, signs nothing. */
  watch: (address: string) => void;
}

const Ctx = createContext<WalletValue | null>(null);

export const shortAddress = (a: string) => `${a.slice(0, 9)}…${a.slice(-6)}`;

const detect = () => {
  try {
    return isQorexInstalled() && getQorexNative() !== undefined;
  } catch {
    return false;
  }
};

async function readBalance(address: string): Promise<string | null> {
  try {
    const res = await fetch(`/chain/cosmos/bank/v1beta1/balances/${encodeURIComponent(address)}`);
    if (!res.ok) return null;
    const body = (await res.json()) as { balances?: { denom: string; amount: string }[] };
    const uqor = Number(body.balances?.find((b) => b.denom === "uqor")?.amount ?? "0");
    return `${(uqor / 1e6).toLocaleString(undefined, { maximumFractionDigits: 2 })} QOR`;
  } catch {
    return null;
  }
}

export function WalletProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
  const [viewOnly, setViewOnly] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // The extension can inject itself a moment after the page loads, so look a few times.
  useEffect(() => {
    let n = 0;
    const look = () => setInstalled(detect());
    look();
    const t = setInterval(() => (++n > 8 ? clearInterval(t) : look()), 800);
    window.addEventListener("focus", look);
    return () => { clearInterval(t); window.removeEventListener("focus", look); };
  }, []);

  const connect = useCallback(async (quiet = false) => {
    setError("");
    const native = getQorexNative();
    if (!native) {
      if (!quiet) setError("QoreX is not installed in this browser.");
      return;
    }
    setBusy(true);
    try {
      await native.enable(CHAIN_ID);
      const key = await native.getKey(CHAIN_ID);
      if (!key.bech32Address) throw new Error("QoreX did not return an address.");
      setAddress(key.bech32Address);
      setViewOnly(false);
      try { localStorage.setItem(STORED, key.bech32Address); localStorage.removeItem(WATCHED); } catch { /* storage can be blocked */ }
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (!quiet) setError(/unsupported chain|unrecognized chain/i.test(msg) ? "Switch QoreX to the QoreChain testnet (qorechain-diana), then connect again." : msg);
    } finally {
      setBusy(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setAddress(null);
    setBalance(null);
    setViewOnly(false);
    setError("");
    try { localStorage.removeItem(STORED); localStorage.removeItem(WATCHED); } catch { /* ignore */ }
  }, []);

  const watch = useCallback((raw: string) => {
    const a = raw.trim();
    if (!/^qor1[a-z0-9]{30,60}$/.test(a)) { setError("That is not a qor1 address."); return; }
    setError("");
    setViewOnly(true);
    setAddress(a);
    try { localStorage.setItem(WATCHED, a); } catch { /* ignore */ }
  }, []);

  // Bring back an address that was being viewed.
  useEffect(() => {
    try {
      const a = localStorage.getItem(WATCHED);
      if (a) { setViewOnly(true); setAddress(a); }
    } catch { /* ignore */ }
  }, []);

  // Reconnect quietly if this browser connected before and QoreX is there.
  useEffect(() => {
    if (!installed || address) return;
    let was: string | null = null;
    try { was = localStorage.getItem(STORED); } catch { /* ignore */ }
    if (was) void connect(true);
  }, [installed, address, connect]);

  useEffect(() => {
    if (!address) return;
    let live = true;
    const load = () => readBalance(address).then((b) => live && setBalance(b));
    void load();
    const t = setInterval(load, 30_000);
    return () => { live = false; clearInterval(t); };
  }, [address]);

  const value = useMemo<WalletValue>(() => ({ address, balance, viewOnly, installed, busy, error, connect: () => connect(false), disconnect, watch }), [address, balance, viewOnly, installed, busy, error, connect, disconnect, watch]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useWallet(): WalletValue {
  const v = useContext(Ctx);
  if (!v) throw new Error("useWallet needs a WalletProvider above it.");
  return v;
}
