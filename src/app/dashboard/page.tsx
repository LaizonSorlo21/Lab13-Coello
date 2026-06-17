import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import LogoutButton from "@/components/LogoutButton";

export default async function DashboardPage() {
  const session = await getServerSession();

  if (!session) redirect("/signIn");

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#0a0e1a",
        color: "#e2e8f0",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 48px",
          borderBottom: "1px solid #1e293b",
        }}
      >
        <Link href="/" style={{ fontSize: "20px", fontWeight: 700, color: "#fff", textDecoration: "none" }}>
          Auth<span style={{ color: "#3b82f6" }}>Lab</span>
        </Link>
        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <Link href="/profile" style={{ color: "#cbd5e1", textDecoration: "none", fontSize: "14px", fontWeight: 500 }}>
            Perfil
          </Link>
          <LogoutButton />
        </div>
      </nav>

      <section style={{ maxWidth: "900px", margin: "0 auto", padding: "60px 24px" }}>
        <h1 style={{ fontSize: "32px", fontWeight: 800, color: "#fff", marginBottom: "8px" }}>
          Dashboard
        </h1>
        <p style={{ color: "#94a3b8", fontSize: "15px", marginBottom: "40px" }}>
          Sesión activa como <strong style={{ color: "#e2e8f0" }}>{session.user?.email}</strong>
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
        >
          <div style={{ backgroundColor: "#111827", border: "1px solid #1e293b", borderRadius: "14px", padding: "24px" }}>
            <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "6px" }}>Estado</p>
            <p style={{ color: "#4ade80", fontSize: "18px", fontWeight: 700, margin: 0 }}>Activo</p>
          </div>
          <div style={{ backgroundColor: "#111827", border: "1px solid #1e293b", borderRadius: "14px", padding: "24px" }}>
            <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "6px" }}>Método</p>
            <p style={{ color: "#e2e8f0", fontSize: "18px", fontWeight: 700, margin: 0 }}>JWT</p>
          </div>
          <div style={{ backgroundColor: "#111827", border: "1px solid #1e293b", borderRadius: "14px", padding: "24px" }}>
            <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "6px" }}>Usuario</p>
            <p style={{ color: "#e2e8f0", fontSize: "18px", fontWeight: 700, margin: 0 }}>{session.user?.name || "—"}</p>
          </div>
        </div>
      </section>
    </main>
  );
}