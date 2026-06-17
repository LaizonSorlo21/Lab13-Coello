import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import LogoutButton from "@/components/LogoutButton";

export default async function ProfilePage() {
  const session = await getServerSession();

  if (!session) redirect("/signIn");

  const initials = (session.user?.name || session.user?.email || "U")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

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
          <Link href="/dashboard" style={{ color: "#cbd5e1", textDecoration: "none", fontSize: "14px", fontWeight: 500 }}>
            Dashboard
          </Link>
          <LogoutButton />
        </div>
      </nav>

      <section style={{ maxWidth: "500px", margin: "0 auto", padding: "60px 24px" }}>
        <div
          style={{
            backgroundColor: "#111827",
            border: "1px solid #1e293b",
            borderRadius: "16px",
            padding: "32px",
            textAlign: "center",
          }}
        >
          {session.user?.image ? (
            <Image
              src={session.user.image}
              alt="avatar"
              width={88}
              height={88}
              style={{ borderRadius: "50%", margin: "0 auto 20px", display: "block" }}
            />
          ) : (
            <div
              style={{
                width: "88px",
                height: "88px",
                borderRadius: "50%",
                backgroundColor: "#3b82f6",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 700,
                margin: "0 auto 20px",
              }}
            >
              {initials}
            </div>
          )}

          <h1 style={{ fontSize: "22px", fontWeight: 700, color: "#fff", marginBottom: "4px" }}>
            {session.user?.name || "Usuario"}
          </h1>
          <p style={{ color: "#94a3b8", fontSize: "14px", marginBottom: "28px" }}>
            {session.user?.email}
          </p>

          <div style={{ textAlign: "left", borderTop: "1px solid #1e293b", paddingTop: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0" }}>
              <span style={{ color: "#64748b", fontSize: "13px" }}>Nombre</span>
              <span style={{ color: "#e2e8f0", fontSize: "13px", fontWeight: 600 }}>{session.user?.name || "—"}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0" }}>
              <span style={{ color: "#64748b", fontSize: "13px" }}>Correo</span>
              <span style={{ color: "#e2e8f0", fontSize: "13px", fontWeight: 600 }}>{session.user?.email}</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}