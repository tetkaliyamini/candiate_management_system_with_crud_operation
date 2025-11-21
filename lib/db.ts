import sqlite3 from "sqlite3"
import { open } from "sqlite"
import path from "path"

let db: any = null

export async function initDb() {
  if (db) return db

  db = await open({
    filename: path.join(process.cwd(), "candidates.db"),
    driver: sqlite3.Database,
  })

  await db.exec(`
    CREATE TABLE IF NOT EXISTS candidates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      experienceYears INTEGER NOT NULL,
      skills TEXT NOT NULL,
      location TEXT NOT NULL,
      status TEXT DEFAULT 'applied',
      isDeleted INTEGER DEFAULT 0,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role TEXT DEFAULT 'user',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `)

  return db
}

export async function getDb() {
  if (!db) {
    await initDb()
  }
  return db
}
