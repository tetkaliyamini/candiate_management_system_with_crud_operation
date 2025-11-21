"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface CSVUploadProps {
  onSuccess?: () => void
}

export function CSVUpload({ onSuccess }: CSVUploadProps) {
  const { token } = useAuth()
  const [file, setFile] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<any>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file || !token) return

    setIsLoading(true)
    setResult(null)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const res = await fetch("/api/candidates/bulk-upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      })

      const data = await res.json()
      setResult(data)

      if (res.ok && onSuccess) {
        onSuccess()
      }
    } catch (err: any) {
      setResult({ error: err.message })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bulk Upload CSV</CardTitle>
        <CardDescription>Upload a CSV file with candidate data</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input type="file" accept=".csv" onChange={(e) => setFile(e.target.files?.[0] || null)} required />
          <Button type="submit" disabled={isLoading || !file} className="w-full">
            {isLoading ? "Uploading..." : "Upload"}
          </Button>
          {result && (
            <div className="text-sm">
              {result.error ? (
                <div className="text-destructive">{result.error}</div>
              ) : (
                <div className="text-green-600">
                  Inserted: {result.inserted}, Errors: {result.errors.length}
                </div>
              )}
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
