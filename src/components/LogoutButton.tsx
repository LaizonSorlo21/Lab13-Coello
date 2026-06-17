"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      style={{
        backgroundColor: "transparent",
        color: "#f87171",
        padding: "8px 16px",
        borderRadius: "8px",
        border: "1px solid #334155",
        cursor: "pointer",
        fontWeight: 600,
        fontSize: "14px",
      }}
    >
      Cerrar sesión
    </button>
  );
}