"use client";

import React from "react";
import { useState } from "react";
import { useAuth } from "../../../hooks/useAuth";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    try {
      await login(email, password);
    } catch {
      alert("Login failed");
    }
  }
  return (
    <div className="h-screen max-w-md mx-auto flex items-center justify-center">
      <div className="w-full px-4">
        <h1 className="text-2xl font-semibold text-center mb-4">
          Masuk ke <span className="italic">Your</span>Voucher
        </h1>

        <label>Email</label>
        <input
          type="email"
          placeholder="Email"
          className="border border-indigo-500 p-2 w-full mb-2 rounded-md"
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Password"
          className="border border-indigo-500 p-2 w-full mb-4 rounded-md"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-indigo-500 text-white px-6 py-2 w-full rounded-md cursor-pointer"
        >
          Login
        </button>
      </div>
    </div>
  );
}

// "use client";

// import { useState } from "react";
// import { useAuth } from "../../../hooks/useAuth";

// export default function LoginPage() {

//   return (
//     <div>
//       <h1>Login</h1>
//       <input onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
//       <input type="password" onChange={(e) => setPassword(e.target.value)} />
//       <button onClick={handleLogin}>Login</button>
//     </div>
//   );
// }
