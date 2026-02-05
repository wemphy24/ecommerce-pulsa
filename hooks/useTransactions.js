"use client";

import { useEffect, useState } from "react";
import { api } from "../lib/api";

export function useTransactions({ customerId } = {}) {
  const [transactions, setTransactions] = useState([]);

  async function fetchTransactions() {
    const url = customerId
      ? `/transactions?customerId=${customerId}`
      : "/transactions";
    setTransactions(await api(url));
  }

  async function createTransaction(data) {
    await api("/transactions", {
      method: "POST",
      body: JSON.stringify(data),
    });
    fetchTransactions();
  }

  async function updateTransaction(id, payload) {
    await api(`/transactions/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
    fetchTransactions();
  }

  useEffect(() => {
    fetchTransactions();
  }, []);

  return {
    transactions,
    createTransaction,
    updateTransaction,
  };
}
