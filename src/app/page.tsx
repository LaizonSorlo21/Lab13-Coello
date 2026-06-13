import { getServerSession } from "next-auth";
import Link from "next/link";
import LogoutButton from "@/components/LogoutButton";

export default async function Home() {
  const session = await getServerSession();

  return (
    <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "24px", backgroundColor: "#f0f4f8" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", color: "#1a202c" }}>Inicio</h1>

      {session ? (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
          <p style={{ color: "#4a5568" }}>Bienvenido, <strong>{session.user?.name}</strong></p>
          <Link href="/dashboard" style={{ backgroundColor: "#3182ce", color: "white", padding: "10px 24px", borderRadius: "8px", textDecoration: "none" }}>
            Ir al Dashboard
          </Link>
          <Link href="/profile" style={{ backgroundColor: "#38a169", color: "white", padding: "10px 24px", borderRadius: "8px", textDecoration: "none" }}>
            Ver Perfil
          </Link>
          <LogoutButton />
        </div>
      ) : (
        <div style={{ display: "flex", gap: "16px" }}>
          <Link href="/signIn" style={{ backgroundColor: "#3182ce", color: "white", padding: "10px 24px", borderRadius: "8px", textDecoration: "none", fontWeight: "600" }}>
            Iniciar sesión
          </Link>
          <Link href="/register" style={{ backgroundColor: "#2d3748", color: "white", padding: "10px 24px", borderRadius: "8px", textDecoration: "none", fontWeight: "600" }}>
            Registrarse
          </Link>
        </div>
      )}
    </main>
  );
}