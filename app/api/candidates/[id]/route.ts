import { initDb } from "@/lib/db"
import { validateCandidate } from "@/lib/validation"
import { verifyToken } from "@/lib/auth"

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const token = req.headers.get("authorization")?.split(" ")[1]
    if (!token || !verifyToken(token)) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await initDb()
    const candidate = await db.get("SELECT * FROM candidates WHERE id = ? AND isDeleted = 0", [params.id])

    if (!candidate) {
      return Response.json({ error: "Candidate not found" }, { status: 404 })
    }

    return Response.json(candidate)
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const token = req.headers.get("authorization")?.split(" ")[1]
    if (!token || !verifyToken(token)) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const errors = validateCandidate(body)

    if (errors.length > 0) {
      return Response.json({ errors }, { status: 400 })
    }

    const db = await initDb()
    await db.run(
      `UPDATE candidates SET name = ?, email = ?, experienceYears = ?, skills = ?, location = ?, status = ?, updatedAt = CURRENT_TIMESTAMP
       WHERE id = ? AND isDeleted = 0`,
      [body.name, body.email, body.experienceYears, body.skills, body.location, body.status, params.id],
    )

    return Response.json({ id: params.id, ...body })
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const token = req.headers.get("authorization")?.split(" ")[1]
    if (!token || !verifyToken(token)) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await initDb()
    await db.run("UPDATE candidates SET isDeleted = 1 WHERE id = ?", [params.id])

    return Response.json({ message: "Soft deleted" })
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}
