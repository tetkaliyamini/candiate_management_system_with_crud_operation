import { initDb } from "@/lib/db"
import { verifyToken } from "@/lib/auth"

export async function GET(req: Request) {
  try {
    const token = req.headers.get("authorization")?.split(" ")[1]
    if (!token || !verifyToken(token)) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await initDb()
    const candidates = await db.all(
      "SELECT id, name, email, experienceYears, skills, location, status FROM candidates WHERE isDeleted = 0",
    )

    const headers = ["id", "name", "email", "experienceYears", "skills", "location", "status"]
    const csv = [
      headers.join(","),
      ...candidates.map((c) =>
        headers
          .map((h) => {
            const value = c[h]
            return typeof value === "string" && value.includes(",") ? `"${value}"` : value
          })
          .join(","),
      ),
    ].join("\n")

    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": 'attachment; filename="candidates.csv"',
      },
    })
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}
