"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { CandidateTable } from "@/components/candidate-table"
import { CandidateForm } from "@/components/candidate-form"
import { CSVUpload } from "@/components/csv-upload"
import { CSVExport } from "@/components/csv-export"
import { Card } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"

export default function DashboardPage() {
  const router = useRouter()
  const { token, email, logout, isLoading } = useAuth()
  const [showForm, setShowForm] = useState(false)
  const [showUpload, setShowUpload] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)
  const { toast } = useToast()

  useEffect(() => {
    if (!isLoading && !token) {
      router.push("/login")
    }
  }, [token, isLoading, router])

  const handleLogout = () => {
    toast({
      title: "Logged out",
      description: "You have been successfully logged out.",
    })
    logout()
  }

  const handleFormSuccess = () => {
    setShowForm(false)
    setRefreshKey((k) => k + 1)
    toast({
      title: "Success",
      description: "Candidate added successfully!",
    })
  }

  const handleUploadSuccess = () => {
    setShowUpload(false)
    setRefreshKey((k) => k + 1)
    toast({
      title: "Success",
      description: "Candidates uploaded successfully!",
    })
  }

  if (!isLoading && !token) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <header className="border-b border-border backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">CM</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold">Candidate Manager</h1>
              <p className="text-xs text-muted-foreground">Streamline your hiring</p>
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <Badge variant="secondary">{email}</Badge>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="hover:bg-destructive hover:text-white transition-colors bg-transparent"
            >
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-3 mb-8 flex-wrap">
          <Button
            onClick={() => setShowForm(!showForm)}
            className={`transition-all duration-200 ${showForm ? "ring-2 ring-primary" : ""}`}
            size="lg"
          >
            {showForm ? "✕ Hide Form" : "+ Add Candidate"}
          </Button>
          <Button
            onClick={() => setShowUpload(!showUpload)}
            variant={showUpload ? "default" : "outline"}
            className={`transition-all duration-200 ${showUpload ? "ring-2 ring-primary" : ""}`}
            size="lg"
          >
            {showUpload ? "✕ Hide Upload" : "⬆ Bulk Upload"}
          </Button>
          <CSVExport />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 animate-in fade-in slide-in-from-left">
            <Card className="p-6">
              <CandidateTable key={refreshKey} />
            </Card>
          </div>

          <div className="space-y-4">
            {showForm && (
              <div className="animate-in fade-in slide-in-from-right">
                <CandidateForm onSuccess={handleFormSuccess} />
              </div>
            )}
            {showUpload && (
              <div className="animate-in fade-in slide-in-from-right">
                <CSVUpload onSuccess={handleUploadSuccess} />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
