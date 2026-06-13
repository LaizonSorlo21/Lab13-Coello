import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/LogoutButton";

export default async function DashboardPage() {
  const session = await getServerSession();

  if (!session) redirect("/signIn");

  return (
    <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "24px", backgroundColor: "#f0f4f8" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", color: "#1a202c" }}>Dashboard</h1>
      <p style={{ color: "#4a5568" }}>Sesión activa como: <strong>{session.user?.email}</strong></p>
      <LogoutButton />
    </main>
  );
}