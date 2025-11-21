module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/sqlite3 [external] (sqlite3, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("sqlite3", () => require("sqlite3"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/Downloads/candidate-management-system/lib/db.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getDb",
    ()=>getDb,
    "initDb",
    ()=>initDb
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$sqlite3__$5b$external$5d$__$28$sqlite3$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/sqlite3 [external] (sqlite3, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$node_modules$2f$sqlite$2f$build$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Downloads/candidate-management-system/node_modules/sqlite/build/index.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
;
;
;
let db = null;
async function initDb() {
    if (db) return db;
    db = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$node_modules$2f$sqlite$2f$build$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["open"])({
        filename: __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "candidates.db"),
        driver: __TURBOPACK__imported__module__$5b$externals$5d2f$sqlite3__$5b$external$5d$__$28$sqlite3$2c$__cjs$29$__["default"].Database
    });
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
  `);
    return db;
}
async function getDb() {
    if (!db) {
        await initDb();
    }
    return db;
}
}),
"[project]/Downloads/candidate-management-system/lib/validation.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "validateCandidate",
    ()=>validateCandidate
]);
function validateCandidate(data) {
    const errors = [];
    if (!data.name || typeof data.name !== "string" || data.name.trim().length === 0) {
        errors.push("Name is required");
    }
    if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errors.push("Valid email is required");
    }
    if (data.experienceYears === undefined || data.experienceYears < 0 || data.experienceYears > 100) {
        errors.push("Experience years must be between 0 and 100");
    }
    if (!data.skills || typeof data.skills !== "string" || data.skills.trim().length === 0) {
        errors.push("Skills are required");
    }
    if (!data.location || typeof data.location !== "string" || data.location.trim().length === 0) {
        errors.push("Location is required");
    }
    const validStatuses = [
        "applied",
        "interviewed",
        "placed",
        "rejected"
    ];
    if (data.status && !validStatuses.includes(data.status)) {
        errors.push("Invalid status");
    }
    return errors;
}
}),
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[project]/Downloads/candidate-management-system/lib/auth.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generateToken",
    ()=>generateToken,
    "verifyToken",
    ()=>verifyToken
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/candidate-management-system/node_modules/jsonwebtoken/index.js [app-route] (ecmascript)");
;
const SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";
function generateToken(userId, email, role) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].sign({
        userId,
        email,
        role
    }, SECRET, {
        expiresIn: "24h"
    });
}
function verifyToken(token) {
    try {
        return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].verify(token, SECRET);
    } catch  {
        return null;
    }
}
}),
"[project]/Downloads/candidate-management-system/app/api/candidates/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/candidate-management-system/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$lib$2f$validation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/candidate-management-system/lib/validation.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/candidate-management-system/lib/auth.ts [app-route] (ecmascript)");
;
;
;
async function GET(req) {
    try {
        const token = req.headers.get("authorization")?.split(" ")[1];
        if (!token || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["verifyToken"])(token)) {
            return Response.json({
                error: "Unauthorized"
            }, {
                status: 401
            });
        }
        const url = new URL(req.url);
        const page = Number.parseInt(url.searchParams.get("page") || "1");
        const size = Number.parseInt(url.searchParams.get("size") || "10");
        const search = url.searchParams.get("search") || "";
        const status = url.searchParams.get("status") || "";
        const db = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["initDb"])();
        let query = "SELECT * FROM candidates WHERE isDeleted = 0";
        const params = [];
        if (search) {
            query += " AND (name LIKE ? OR email LIKE ? OR skills LIKE ?)";
            const searchParam = `%${search}%`;
            params.push(searchParam, searchParam, searchParam);
        }
        if (status) {
            query += " AND status = ?";
            params.push(status);
        }
        const total = await db.get(`SELECT COUNT(*) as count FROM candidates WHERE isDeleted = 0${search ? " AND (name LIKE ? OR email LIKE ? OR skills LIKE ?)" : ""}${status ? " AND status = ?" : ""}`, params);
        const offset = (page - 1) * size;
        query += " ORDER BY createdAt DESC LIMIT ? OFFSET ?";
        params.push(size, offset);
        const candidates = await db.all(query, params);
        return Response.json({
            data: candidates,
            page,
            size,
            total: total.count,
            totalPages: Math.ceil(total.count / size)
        });
    } catch (error) {
        return Response.json({
            error: error.message
        }, {
            status: 500
        });
    }
}
async function POST(req) {
    try {
        const token = req.headers.get("authorization")?.split(" ")[1];
        if (!token || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["verifyToken"])(token)) {
            return Response.json({
                error: "Unauthorized"
            }, {
                status: 401
            });
        }
        const body = await req.json();
        const errors = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$lib$2f$validation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["validateCandidate"])(body);
        if (errors.length > 0) {
            return Response.json({
                errors
            }, {
                status: 400
            });
        }
        const db = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["initDb"])();
        const result = await db.run(`INSERT INTO candidates (name, email, experienceYears, skills, location, status)
       VALUES (?, ?, ?, ?, ?, ?)`, [
            body.name,
            body.email,
            body.experienceYears,
            body.skills,
            body.location,
            body.status || "applied"
        ]);
        return Response.json({
            id: result.lastID,
            ...body
        }, {
            status: 201
        });
    } catch (error) {
        return Response.json({
            error: error.message
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1f912464._.js.map