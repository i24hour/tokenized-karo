"use client";

import { useEffect, useState } from "react";

import { readHoldings, subscribeHoldings, type Holding } from "@/lib/holdings";

export function useHoldings(): {
  holdings: Holding[];
  ready: boolean;
  unreadable: boolean;
  refresh: () => void;
} {
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [ready, setReady] = useState(false);
  const [unreadable, setUnreadable] = useState(false);

  useEffect(() => {
    const sync = () => {
      const snapshot = readHoldings();
      setHoldings(snapshot.holdings);
      setUnreadable(snapshot.unreadable);
      setReady(true);
    };
    sync();
    return subscribeHoldings(sync);
  }, []);

  return {
    holdings,
    ready,
    unreadable,
    refresh: () => {
      const snapshot = readHoldings();
      setHoldings(snapshot.holdings);
      setUnreadable(snapshot.unreadable);
    },
  };
}
