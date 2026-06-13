"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaGoogle, FaGithub } from "react-icons/fa";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      setError(res.error);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "24px", backgroundColor: "#f0f4f8" }}>
      <h1 style={{ fontSize: "1.8rem", fontWeight: "bold", color: "#1a202c" }}>Iniciar Sesión</h1>

      <form onSubmit={handleCredentials} style={{ display: "flex", flexDirection: "column", gap: "12px", backgroundColor: "white", padding: "32px", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", width: "320px" }}>
        {error && <p style={{ color: "#e53e3e", fontSize: "14px" }}>{error}</p>}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ border: "1px solid #cbd5e0", borderRadius: "8px", padding: "10px", fontSize: "14px", outline: "none", color: "#1a202c" }}
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ border: "1px solid #cbd5e0", borderRadius: "8px", padding: "10px", fontSize: "14px", outline: "none", color: "#1a202c" }}
        />
        <button type="submit" style={{ backgroundColor: "#3182ce", color: "white", padding: "12px", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "600", fontSize: "15px" }}>
          Entrar
        </button>
      </form>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <button
          onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
          style={{ display: "flex", alignItems: "center", gap: "8px", backgroundColor: "#e53e3e", color: "white", padding: "12px 32px", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "600", fontSize: "15px" }}
        >
          <FaGoogle /> Iniciar con Google
        </button>
        <button
          onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
          style={{ display: "flex", alignItems: "center", gap: "8px", backgroundColor: "#2d3748", color: "white", padding: "12px 32px", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "600", fontSize: "15px" }}
        >
          <FaGithub /> Iniciar con GitHub
        </button>
      </div>
    </main>
  );
}