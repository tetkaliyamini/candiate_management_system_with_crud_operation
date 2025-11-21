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
    const user = await db.get("SELECT id, password, role FROM users WHERE email = ?", [email])

    if (!user) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const token = generateToken(user.id, email, user.role)

    return Response.json({ token, email, role: user.role }, { status: 200 })
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}
