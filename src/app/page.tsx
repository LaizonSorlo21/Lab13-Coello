import { getServerSession } from "next-auth";
import Link from "next/link";
import LogoutButton from "@/components/LogoutButton";

export default async function Home() {
  const session = await getServerSession();

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#0a0e1a",
        color: "#e2e8f0",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Nav */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 48px",
          borderBottom: "1px solid #1e293b",
        }}
      >
        <span style={{ fontSize: "20px", fontWeight: 700, color: "#fff", letterSpacing: "-0.02em" }}>
          Auth<span style={{ color: "#3b82f6" }}>Lab</span>
        </span>
        {!session && (
          <div style={{ display: "flex", gap: "12px" }}>
            <Link
              href="/signIn"
              style={{
                color: "#cbd5e1",
                textDecoration: "none",
                padding: "8px 18px",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              Iniciar sesión
            </Link>
            <Link
              href="/register"
              style={{
                backgroundColor: "#3b82f6",
                color: "#fff",
                textDecoration: "none",
                padding: "8px 18px",
                borderRadius: "8px",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              Crear cuenta
            </Link>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section
        style={{
          maxWidth: "720px",
          margin: "0 auto",
          textAlign: "center",
          padding: "120px 24px 80px",
        }}
      >
        <div
          style={{
            display: "inline-block",
            fontSize: "13px",
            fontWeight: 600,
            color: "#3b82f6",
            backgroundColor: "rgba(59,130,246,0.1)",
            padding: "6px 14px",
            borderRadius: "999px",
            marginBottom: "24px",
            letterSpacing: "0.02em",
          }}
        >
          NextAuth.js · OAuth 2.0
        </div>

        <h1
          style={{
            fontSize: "48px",
            fontWeight: 800,
            color: "#fff",
            lineHeight: 1.15,
            letterSpacing: "-0.03em",
            marginBottom: "20px",
          }}
        >
          {session ? (
            <>Hola de nuevo, <span style={{ color: "#3b82f6" }}>{session.user?.name?.split(" ")[0]}</span></>
          ) : (
            <>Autenticación segura, <span style={{ color: "#3b82f6" }}>sin complicaciones</span></>
          )}
        </h1>

        <p style={{ fontSize: "17px", color: "#94a3b8", lineHeight: 1.6, marginBottom: "40px" }}>
          {session
            ? "Tu sesión está activa. Accede a tu panel o revisa tu perfil."
            : "Inicia sesión con Google, GitHub o tu correo. Sesiones protegidas con JWT y rutas privadas seguras."}
        </p>

        {session ? (
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              href="/dashboard"
              style={{
                backgroundColor: "#3b82f6",
                color: "#fff",
                textDecoration: "none",
                padding: "14px 28px",
                borderRadius: "10px",
                fontWeight: 600,
                fontSize: "15px",
              }}
            >
              Ir al Dashboard
            </Link>
            <Link
              href="/profile"
              style={{
                backgroundColor: "transparent",
                color: "#e2e8f0",
                textDecoration: "none",
                padding: "14px 28px",
                borderRadius: "10px",
                fontWeight: 600,
                fontSize: "15px",
                border: "1px solid #334155",
              }}
            >
              Ver perfil
            </Link>
            <div style={{ marginLeft: "4px" }}>
              <LogoutButton />
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              href="/signIn"
              style={{
                backgroundColor: "#3b82f6",
                color: "#fff",
                textDecoration: "none",
                padding: "14px 28px",
                borderRadius: "10px",
                fontWeight: 600,
                fontSize: "15px",
              }}
            >
              Iniciar sesión
            </Link>
            <Link
              href="/register"
              style={{
                backgroundColor: "transparent",
                color: "#e2e8f0",
                textDecoration: "none",
                padding: "14px 28px",
                borderRadius: "10px",
                fontWeight: 600,
                fontSize: "15px",
                border: "1px solid #334155",
              }}
            >
              Crear una cuenta
            </Link>
          </div>
        )}
      </section>

      {/* Features */}
      <section
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "0 24px 100px",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
        }}
      >
        {[
          { title: "OAuth con Google", desc: "Inicia sesión con tu cuenta de Google en un click." },
          { title: "OAuth con GitHub", desc: "Conecta tu cuenta de desarrollador de forma segura." },
          { title: "Credenciales propias", desc: "Registro con contraseña cifrada usando bcrypt." },
        ].map((f) => (
          <div
            key={f.title}
            style={{
              backgroundColor: "#111827",
              border: "1px solid #1e293b",
              borderRadius: "14px",
              padding: "24px",
            }}
          >
            <h3 style={{ color: "#fff", fontSize: "16px", fontWeight: 700, marginBottom: "8px" }}>
              {f.title}
            </h3>
            <p style={{ color: "#94a3b8", fontSize: "14px", lineHeight: 1.5, margin: 0 }}>
              {f.desc}
            </p>
          </div>
        ))}
      </section>
    </main>
  );
}