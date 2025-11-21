import { initDb } from "@/lib/db"
import { validateCandidate } from "@/lib/validation"
import { verifyToken } from "@/lib/auth"

export async function GET(req: Request) {
  try {
    const token = req.headers.get("authorization")?.split(" ")[1]
    if (!token || !verifyToken(token)) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const url = new URL(req.url)
    const page = Number.parseInt(url.searchParams.get("page") || "1")
    const size = Number.parseInt(url.searchParams.get("size") || "10")
    const search = url.searchParams.get("search") || ""
    const status = url.searchParams.get("status") || ""

    const db = await initDb()
    let query = "SELECT * FROM candidates WHERE isDeleted = 0"
    const params: any[] = []

    if (search) {
      query += " AND (name LIKE ? OR email LIKE ? OR skills LIKE ?)"
      const searchParam = `%${search}%`
      params.push(searchParam, searchParam, searchParam)
    }

    if (status) {
      query += " AND status = ?"
      params.push(status)
    }

    const total = await db.get(
      `SELECT COUNT(*) as count FROM candidates WHERE isDeleted = 0${
        search ? " AND (name LIKE ? OR email LIKE ? OR skills LIKE ?)" : ""
      }${status ? " AND status = ?" : ""}`,
      params,
    )

    const offset = (page - 1) * size
    query += " ORDER BY createdAt DESC LIMIT ? OFFSET ?"
    params.push(size, offset)

    const candidates = await db.all(query, params)

    return Response.json({
      data: candidates,
      page,
      size,
      total: total.count,
      totalPages: Math.ceil(total.count / size),
    })
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}

export async function POST(req: Request) {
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
    const result = await db.run(
      `INSERT INTO candidates (name, email, experienceYears, skills, location, status)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [body.name, body.email, body.experienceYears, body.skills, body.location, body.status || "applied"],
    )

    return Response.json({ id: result.lastID, ...body }, { status: 201 })
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}
