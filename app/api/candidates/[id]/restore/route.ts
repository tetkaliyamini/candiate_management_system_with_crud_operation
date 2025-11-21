import { initDb } from "@/lib/db"
import { verifyToken } from "@/lib/auth"

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const token = req.headers.get("authorization")?.split(" ")[1]
    if (!token || !verifyToken(token)) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await initDb()
    await db.run("UPDATE candidates SET isDeleted = 0 WHERE id = ?", [params.id])

    return Response.json({ message: "Restored" })
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}
