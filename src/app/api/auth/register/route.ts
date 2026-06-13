import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { users } from "@/lib/users";

export async function POST(req: NextRequest) {
  const { name, email, password } = await req.json();

  if (!name || !email || !password) {
    return NextResponse.json({ error: "Todos los campos son requeridos" }, { status: 400 });
  }

  const exists = users.find((u) => u.email === email);
  if (exists) {
    return NextResponse.json({ error: "El usuario ya existe" }, { status: 400 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  users.push({
    id: String(Date.now()),
    name,
    email,
    password: hashedPassword,
  });

  return NextResponse.json({ message: "Usuario registrado correctamente" });
}