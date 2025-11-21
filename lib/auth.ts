import jwt from "jsonwebtoken"

const SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production"

export function generateToken(userId: number, email: string, role: string) {
  return jwt.sign({ userId, email, role }, SECRET, { expiresIn: "24h" })
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, SECRET) as { userId: number; email: string; role: string }
  } catch {
    return null
  }
}
