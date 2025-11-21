import { initDb } from "@/lib/db"
import { verifyToken } from "@/lib/auth"

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const token = req.headers.get("authorization")?.split(" ")[1]
    if (!token || !verifyToken(token)) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await initDb()
    await db.run("DELETE FROM candidates WHERE id = ?", [params.id])

    return Response.json({ message: "Hard deleted" })
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}
