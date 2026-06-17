"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (res.ok) {
      setMessage("ok:Cuenta creada. Redirigiendo...");
      setTimeout(() => router.push("/signIn"), 1200);
    } else {
      setMessage(`error:${data.error || "Error al registrar"}`);
    }
  };

  const inputStyle = {
    width: "100%",
    border: "1px solid #334155",
    backgroundColor: "#0f172a",
    borderRadius: "10px",
    padding: "12px 14px",
    fontSize: "14px",
    outline: "none",
    color: "#f1f5f9",
    boxSizing: "border-box" as const,
  };

  const isOk = message.startsWith("ok:");
  const text = message.split(":").slice(1).join(":");

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#0a0e1a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "24px",
      }}
    >
      <div style={{ width: "380px" }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <Link href="/" style={{ fontSize: "20px", fontWeight: 700, color: "#fff", textDecoration: "none" }}>
            Auth<span style={{ color: "#3b82f6" }}>Lab</span>
          </Link>
          <h1 style={{ fontSize: "24px", fontWeight: 700, color: "#fff", marginTop: "20px", marginBottom: "6px" }}>
            Crea tu cuenta
          </h1>
          <p style={{ color: "#94a3b8", fontSize: "14px", margin: 0 }}>
            Es rápido y gratis
          </p>
        </div>

        <div
          style={{
            backgroundColor: "#111827",
            border: "1px solid #1e293b",
            borderRadius: "16px",
            padding: "28px",
          }}
        >
          <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {message && (
              <p
                style={{
                  color: isOk ? "#4ade80" : "#f87171",
                  fontSize: "13px",
                  margin: 0,
                  backgroundColor: isOk ? "rgba(74,222,128,0.1)" : "rgba(248,113,113,0.1)",
                  padding: "8px 12px",
                  borderRadius: "8px",
                }}
              >
                {text}
              </p>
            )}
            <input
              type="text"
              placeholder="Nombre completo"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={inputStyle}
            />
            <input
              type="email"
              placeholder="tu@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={inputStyle}
            />
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={inputStyle}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                backgroundColor: "#3b82f6",
                color: "#fff",
                padding: "12px",
                borderRadius: "10px",
                border: "none",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: "14px",
                marginTop: "4px",
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? "Creando cuenta..." : "Crear cuenta"}
            </button>
          </form>
        </div>

        <p style={{ textAlign: "center", color: "#94a3b8", fontSize: "14px", marginTop: "24px" }}>
          ¿Ya tienes cuenta?{" "}
          <Link href="/signIn" style={{ color: "#3b82f6", fontWeight: 600, textDecoration: "none" }}>
            Inicia sesión
          </Link>
        </p>
      </div>
    </main>
  );
}