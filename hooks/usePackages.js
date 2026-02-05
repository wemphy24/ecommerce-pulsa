"use client";

import { useEffect, useState } from "react";
import { api } from "../lib/api";

export function usePackages() {
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    api("/packages").then(setPackages);
  }, []);

  return { packages };
}
