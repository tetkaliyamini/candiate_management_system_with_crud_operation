import { initDb } from "@/lib/db"
import { generateToken } from "@/lib/auth"
import bcrypt from "bcryptjs"

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json()

    if (!email || !password) {
      return Response.json({ error: "Email and password required" }, { status: 400 })
    }

    const db = await initDb()
    const existingUser = await db.get("SELECT id FROM users WHERE email = ?", [email])

    if (existingUser) {
      return Response.json({ error: "User already exists" }, { status: 400 })
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const result = await db.run("INSERT INTO users (email, password, role) VALUES (?, ?, ?)", [
      email,
      hashedPassword,
      "user",
    ])

    const token = generateToken(result.lastID, email, "user")

    return Response.json({ token, email }, { status: 201 })
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}
