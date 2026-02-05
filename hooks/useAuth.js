"use client";

import { useRouter } from "next/navigation";
import { api } from "../lib/api";

export function useAuth() {
  const router = useRouter();

  async function login(email, password) {
    const res = await api(`/users?email=${email}&password=${password}`);

    if (!res.length) throw new Error("Invalid credentials");

    localStorage.setItem("user", JSON.stringify(res[0]));

    if (res[0].role === "admin") {
      router.push("/admin/customers");
    } else {
      router.push("/customer/packages");
    }
  }

  function getUser() {
    if (typeof window === "undefined") return null;
    return JSON.parse(localStorage.getItem("user"));
  }

  function logout() {
    localStorage.removeItem("user");
    router.push("/");
  }

  return { login, getUser, logout };
}
