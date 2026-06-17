"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FaGoogle, FaGithub } from "react-icons/fa";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (res?.error) {
      setError(res.error);
    } else {
      router.push("/dashboard");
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
            Bienvenido de nuevo
          </h1>
          <p style={{ color: "#94a3b8", fontSize: "14px", margin: 0 }}>
            Inicia sesión para continuar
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
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
            <button
              onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                backgroundColor: "#1e293b",
                color: "#f1f5f9",
                padding: "11px",
                borderRadius: "10px",
                border: "1px solid #334155",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: "14px",
              }}
            >
              <FaGoogle size={15} /> Continuar con Google
            </button>
            <button
              onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                backgroundColor: "#1e293b",
                color: "#f1f5f9",
                padding: "11px",
                borderRadius: "10px",
                border: "1px solid #334155",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: "14px",
              }}
            >
              <FaGithub size={15} /> Continuar con GitHub
            </button>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", margin: "20px 0" }}>
            <div style={{ flex: 1, height: "1px", backgroundColor: "#1e293b" }} />
            <span style={{ color: "#64748b", fontSize: "12px" }}>o con tu correo</span>
            <div style={{ flex: 1, height: "1px", backgroundColor: "#1e293b" }} />
          </div>

          <form onSubmit={handleCredentials} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {error && (
              <p style={{ color: "#f87171", fontSize: "13px", margin: 0, backgroundColor: "rgba(248,113,113,0.1)", padding: "8px 12px", borderRadius: "8px" }}>
                {error}
              </p>
            )}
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
              {loading ? "Ingresando..." : "Iniciar sesión"}
            </button>
          </form>
        </div>

        <p style={{ textAlign: "center", color: "#94a3b8", fontSize: "14px", marginTop: "24px" }}>
          ¿No tienes cuenta?{" "}
          <Link href="/register" style={{ color: "#3b82f6", fontWeight: 600, textDecoration: "none" }}>
            Regístrate
          </Link>
        </p>
      </div>
    </main>
  );
}