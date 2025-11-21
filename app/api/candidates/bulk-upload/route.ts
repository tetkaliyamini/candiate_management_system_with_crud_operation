import { initDb } from "@/lib/db"
import { verifyToken } from "@/lib/auth"
import { parse } from "csv-parse/sync"

export async function POST(req: Request) {
  try {
    const token = req.headers.get("authorization")?.split(" ")[1]
    if (!token || !verifyToken(token)) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const formData = await req.formData()
    const file = formData.get("file") as File

    if (!file) {
      return Response.json({ error: "File is required" }, { status: 400 })
    }

    const text = await file.text()
    const records = parse(text, {
      columns: true,
      skip_empty_lines: true,
    })

    const db = await initDb()
    let inserted = 0
    const errors = []

    for (const record of records) {
      try {
        const data = {
          name: record.name?.trim(),
          email: record.email?.trim(),
          experienceYears: Number.parseInt(record.experienceYears || "0"),
          skills: record.skills?.trim(),
          location: record.location?.trim(),
          status: record.status || "applied",
        }

        await db.run(
          `INSERT INTO candidates (name, email, experienceYears, skills, location, status)
           VALUES (?, ?, ?, ?, ?, ?)`,
          [data.name, data.email, data.experienceYears, data.skills, data.location, data.status],
        )
        inserted++
      } catch (err: any) {
        errors.push(err.message)
      }
    }

    return Response.json({ inserted, errors })
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}
