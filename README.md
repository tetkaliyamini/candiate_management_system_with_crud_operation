# Candidate Management System

A complete full-stack candidate management application with JWT authentication, CRUD operations, CSV import/export, and more.

## Features

- **Authentication**: JWT-based login and registration
- **CRUD Operations**: Create, Read, Update, Delete candidates
- **Soft Delete & Restore**: Mark candidates as deleted or restore them
- **Hard Delete**: Permanently remove candidates
- **Bulk Upload**: Import candidates from CSV files
- **Export**: Download all candidates as CSV
- **Search & Filter**: Search by name, email, skills and filter by status
- **Pagination**: Navigate through candidate lists
- **Input Validation**: Server-side validation for all inputs

## Tech Stack

- **Frontend**: Next.js, React, TailwindCSS
- **Backend**: Next.js API Routes, SQLite
- **Authentication**: JWT, bcryptjs
- **Database**: SQLite3

## Installation & Setup

### 1. Install Dependencies

\`\`\`bash
npm install
# or
yarn install
\`\`\`

### 2. Environment Setup

Create a `.env.local` file in the root directory:

\`\`\`
JWT_SECRET=your-secret-key-change-in-production
DATABASE_URL=./candidates.db
\`\`\`

### 3. Initialize Database

The database is automatically created on first run in `candidates.db`.

### 4. Run Development Server

\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

Visit `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Candidates
- `GET /api/candidates` - List candidates (with pagination, search, filter)
- `POST /api/candidates` - Create candidate
- `GET /api/candidates/[id]` - Get candidate by ID
- `PUT /api/candidates/[id]` - Update candidate
- `DELETE /api/candidates/[id]` - Soft delete candidate
- `PUT /api/candidates/[id]/restore` - Restore soft-deleted candidate
- `DELETE /api/candidates/[id]/hard-delete` - Permanently delete candidate

### CSV Operations
- `POST /api/candidates/bulk-upload` - Upload CSV file
- `GET /api/candidates/export` - Export all candidates as CSV

## CSV Format

For bulk upload, use the following CSV format:

\`\`\`csv
name,email,experienceYears,skills,location,status
John Doe,john@example.com,5,"React, Node.js",New York,applied
Jane Smith,jane@example.com,3,"Python, Django",San Francisco,interviewed
\`\`\`

## Usage

1. **Register** - Create a new account at `/register`
2. **Login** - Login with your credentials at `/login`
3. **Add Candidates** - Use the form to add candidates one by one
4. **Bulk Upload** - Upload a CSV file with multiple candidates
5. **Search & Filter** - Search candidates and filter by status
6. **Edit** - Click edit to update a candidate
7. **Delete** - Soft delete to mark as deleted, restore to bring back
8. **Export** - Download all candidates as CSV
9. **Hard Delete** - Permanently remove candidates

## Project Structure

\`\`\`
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts
│   │   │   └── register/route.ts
│   │   └── candidates/
│   │       ├── route.ts
│   │       ├── [id]/
│   │       ├── bulk-upload/route.ts
│   │       ├── export/route.ts
│   │       └── restore/route.ts
│   ├── dashboard/page.tsx
│   ├── login/page.tsx
│   ├── register/page.tsx
│   └── page.tsx
├── components/
│   ├── auth-form.tsx
│   ├── candidate-form.tsx
│   ├── candidate-table.tsx
│   ├── csv-export.tsx
│   └── csv-upload.tsx
├── hooks/
│   ├── use-auth.ts
│   └── use-candidates.ts
├── lib/
│   ├── auth.ts
│   ├── db.ts
│   └── validation.ts
└── README.md
\`\`\`

## Sample Credentials

For testing, you can create new users through the registration page.

## Deployment

To deploy to Vercel:

1. Push code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

Note: For production, use a proper database like PostgreSQL instead of SQLite.

## License

MIT
