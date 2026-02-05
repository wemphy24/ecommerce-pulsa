"use client";

import { useEffect, useState } from "react";
import { api } from "../lib/api";

export function useCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchCustomers() {
    setLoading(true);
    setCustomers(await api("/customers"));
    setLoading(false);
  }

  async function createCustomer(data) {
    await api("/customers", {
      method: "POST",
      body: JSON.stringify(data),
    });
    fetchCustomers();
  }

  async function deleteCustomer(id) {
    await api(`/customers/${id}`, { method: "DELETE" });
    fetchCustomers();
  }

  useEffect(() => {
    fetchCustomers();
  }, []);

  return {
    customers,
    loading,
    createCustomer,
    deleteCustomer,
  };
}
