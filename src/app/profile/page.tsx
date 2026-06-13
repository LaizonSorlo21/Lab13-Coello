import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Image from "next/image";
import LogoutButton from "@/components/LogoutButton";

export default async function ProfilePage() {
  const session = await getServerSession();

  if (!session) redirect("/signIn");

  return (
    <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "16px", backgroundColor: "#f0f4f8" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", color: "#1a202c" }}>Perfil</h1>
      {session.user?.image && (
        <Image src={session.user.image} alt="avatar" width={80} height={80} style={{ borderRadius: "50%" }} />
      )}
      <p style={{ color: "#4a5568" }}><strong>Nombre:</strong> {session.user?.name}</p>
      <p style={{ color: "#4a5568" }}><strong>Email:</strong> {session.user?.email}</p>
      <LogoutButton />
    </main>
  );
}