"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      setMessage("Registro exitoso. Redirigiendo...");
      setTimeout(() => router.push("/signIn"), 1500);
    } else {
      setMessage(data.error || "Error al registrar");
    }
  };

  return (
    <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", backgroundColor: "#f0f4f8" }}>
      <h1 style={{ fontSize: "1.8rem", fontWeight: "bold", color: "#1a202c", marginBottom: "24px" }}>Registro</h1>

      <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: "12px", backgroundColor: "white", padding: "32px", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", width: "320px" }}>
        {message && <p style={{ color: message.includes("exitoso") ? "#38a169" : "#e53e3e", fontSize: "14px" }}>{message}</p>}
        <input
          type="text"
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ border: "1px solid #cbd5e0", borderRadius: "8px", padding: "10px", fontSize: "14px", outline: "none", color: "#1a202c" }}
        />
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
        <button type="submit" style={{ backgroundColor: "#38a169", color: "white", padding: "12px", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "600", fontSize: "15px" }}>
          Registrarse
        </button>
      </form>
    </main>
  );
}