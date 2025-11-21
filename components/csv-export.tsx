"use client"

import { useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"

export function CSVExport() {
  const { token } = useAuth()
  const [isLoading, setIsLoading] = useState(false)

  const handleExport = async () => {
    if (!token) return

    setIsLoading(true)
    try {
      const res = await fetch("/api/candidates/export", {
        headers: { Authorization: `Bearer ${token}` },
      })

      const blob = await res.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "candidates.csv"
      a.click()
    } catch (err) {
      alert("Error exporting candidates")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button onClick={handleExport} disabled={isLoading} variant="outline">
      {isLoading ? "Exporting..." : "Export CSV"}
    </Button>
  )
}
