"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { X, Loader2 } from "lucide-react"

interface Candidate {
  id?: number
  name: string
  email: string
  experienceYears: number
  skills: string
  location: string
  status: string
}

interface CandidateFormProps {
  candidate?: Candidate
  onSuccess?: () => void
  onCancel?: () => void
}

export function CandidateForm({ candidate, onSuccess, onCancel }: CandidateFormProps) {
  const { token } = useAuth()
  const { toast } = useToast()
  const [formData, setFormData] = useState(
    candidate || {
      name: "",
      email: "",
      experienceYears: 0,
      skills: "",
      location: "",
      status: "applied",
    },
  )
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<string[]>([])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === "experienceYears" ? Number.parseInt(value) : value,
    }))
    if (errors.length > 0) {
      setErrors([])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!token) return

    setIsLoading(true)
    setErrors([])

    try {
      const method = candidate?.id ? "PUT" : "POST"
      const url = candidate?.id ? `/api/candidates/${candidate.id}` : "/api/candidates"

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok) {
        setErrors(data.errors || [data.error])
        toast({
          title: "Validation Error",
          description: data.error || "Please check your input",
          variant: "destructive",
        })
        return
      }

      if (onSuccess) onSuccess()
    } catch (err: any) {
      setErrors([err.message])
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="border border-border shadow-lg animate-in fade-in">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div>
          <CardTitle>{candidate?.id ? "Edit Candidate" : "Add Candidate"}</CardTitle>
          <CardDescription>Fill in the candidate details below</CardDescription>
        </div>
        {onCancel && (
          <button onClick={onCancel} className="text-muted-foreground hover:text-foreground transition-colors">
            <X className="h-5 w-5" />
          </button>
        )}
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Name *</label>
            <Input
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={isLoading}
              className="transition-all focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Email *</label>
            <Input
              name="email"
              type="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={isLoading}
              className="transition-all focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Experience (years) *</label>
              <Input
                name="experienceYears"
                type="number"
                placeholder="5"
                value={formData.experienceYears}
                onChange={handleChange}
                required
                disabled={isLoading}
                className="transition-all focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Status *</label>
              <Select value={formData.status} onValueChange={(v) => setFormData((p) => ({ ...p, status: v }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="applied">Applied</SelectItem>
                  <SelectItem value="interviewed">Interviewed</SelectItem>
                  <SelectItem value="placed">Placed</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Skills *</label>
            <Input
              name="skills"
              placeholder="React, Node.js, TypeScript"
              value={formData.skills}
              onChange={handleChange}
              required
              disabled={isLoading}
              className="transition-all focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Location *</label>
            <Input
              name="location"
              placeholder="San Francisco, CA"
              value={formData.location}
              onChange={handleChange}
              required
              disabled={isLoading}
              className="transition-all focus:ring-2 focus:ring-primary"
            />
          </div>

          {errors.length > 0 && (
            <div className="p-3 bg-destructive/10 border border-destructive/30 rounded-md space-y-1">
              {errors.map((err, i) => (
                <p key={i} className="text-sm text-destructive">
                  • {err}
                </p>
              ))}
            </div>
          )}

          <Button type="submit" disabled={isLoading} className="w-full h-10 font-medium transition-all">
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                {candidate?.id ? "Updating..." : "Creating..."}
              </>
            ) : candidate?.id ? (
              "Update Candidate"
            ) : (
              "Create Candidate"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
