"use client"

import { useState } from "react"
import { useCandidates } from "@/hooks/use-candidates"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Skeleton } from "@/components/ui/skeleton"
import { useToast } from "@/hooks/use-toast"
import { Trash2, RotateCcw, Edit2 } from "lucide-react"

export function CandidateTable() {
  const { token } = useAuth()
  const { toast } = useToast()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("all")
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [deleteType, setDeleteType] = useState<"soft" | "hard" | null>(null)
  const { candidates, total, totalPages, isLoading, mutate } = useCandidates(page, 10, search, status)

  const handleConfirmDelete = async () => {
    if (!token || deleteId === null || deleteType === null) return

    try {
      const endpoint = deleteType === "soft" ? `/api/candidates/${deleteId}` : `/api/candidates/${deleteId}/hard-delete`
      const method = deleteType === "soft" ? "DELETE" : "DELETE"

      const res = await fetch(endpoint, {
        method,
        headers: { Authorization: `Bearer ${token}` },
      })

      if (res.ok) {
        toast({
          title: "Success",
          description: `Candidate ${deleteType === "soft" ? "deleted" : "permanently removed"} successfully!`,
        })
        mutate()
      } else {
        toast({
          title: "Error",
          description: "Failed to delete candidate",
          variant: "destructive",
        })
      }
    } catch (err) {
      toast({
        title: "Error",
        description: "An error occurred",
        variant: "destructive",
      })
    } finally {
      setDeleteId(null)
      setDeleteType(null)
    }
  }

  const handleRestore = async (id: number) => {
    if (!token) return

    try {
      const res = await fetch(`/api/candidates/${id}/restore`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
      })

      if (res.ok) {
        toast({
          title: "Success",
          description: "Candidate restored successfully!",
        })
        mutate()
      } else {
        toast({
          title: "Error",
          description: "Failed to restore candidate",
          variant: "destructive",
        })
      }
    } catch (err) {
      toast({
        title: "Error",
        description: "An error occurred",
        variant: "destructive",
      })
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex gap-4">
          <Skeleton className="flex-1 h-10" />
          <Skeleton className="w-40 h-10" />
        </div>
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      </div>
    )
  }

  if (candidates.length === 0) {
    return (
      <div className="space-y-4">
        <div className="flex gap-4">
          <Input
            placeholder="Search..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
            className="flex-1"
          />
          <Select
            value={status}
            onValueChange={(v) => {
              setStatus(v)
              setPage(1)
            }}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="applied">Applied</SelectItem>
              <SelectItem value="interviewed">Interviewed</SelectItem>
              <SelectItem value="placed">Placed</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="text-center py-12">
          <p className="text-muted-foreground">No candidates found. Add one to get started!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-4 flex-col sm:flex-row">
        <Input
          placeholder="Search by name, email, skills..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            setPage(1)
          }}
          className="flex-1 transition-all focus:ring-2"
        />
        <Select
          value={status}
          onValueChange={(v) => {
            setStatus(v)
            setPage(1)
          }}
        >
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="applied">Applied</SelectItem>
            <SelectItem value="interviewed">Interviewed</SelectItem>
            <SelectItem value="placed">Placed</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted hover:bg-muted">
              <TableHead className="font-semibold">Name</TableHead>
              <TableHead className="font-semibold">Email</TableHead>
              <TableHead className="font-semibold">Skills</TableHead>
              <TableHead className="font-semibold">Experience</TableHead>
              <TableHead className="font-semibold">Location</TableHead>
              <TableHead className="font-semibold">Status</TableHead>
              <TableHead className="font-semibold text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {candidates.map((candidate: any) => (
              <TableRow key={candidate.id} className="hover:bg-muted/50 transition-colors">
                <TableCell className="font-medium">{candidate.name}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{candidate.email}</TableCell>
                <TableCell className="text-sm">{candidate.skills}</TableCell>
                <TableCell className="text-sm">{candidate.experienceYears} yrs</TableCell>
                <TableCell className="text-sm">{candidate.location}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      candidate.status === "placed"
                        ? "default"
                        : candidate.status === "rejected"
                          ? "destructive"
                          : "secondary"
                    }
                  >
                    {candidate.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex gap-2 justify-end">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 w-8 p-0 hover:bg-primary hover:text-white transition-colors bg-transparent"
                      title="Edit"
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 w-8 p-0 hover:bg-destructive hover:text-white transition-colors bg-transparent"
                      onClick={() => {
                        setDeleteId(candidate.id)
                        setDeleteType("soft")
                      }}
                      title="Soft delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 w-8 p-0 hover:bg-amber-500 hover:text-white transition-colors bg-transparent"
                      onClick={() => handleRestore(candidate.id)}
                      title="Restore"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex justify-between items-center p-4 bg-muted rounded-lg">
        <div className="text-sm text-muted-foreground">
          Showing {(page - 1) * 10 + 1} to {Math.min(page * 10, total)} of {total}
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} variant="outline" size="sm">
            Previous
          </Button>
          <div className="flex items-center gap-2 px-3 text-sm">
            Page {page} of {totalPages}
          </div>
          <Button onClick={() => setPage((p) => p + 1)} disabled={page === totalPages} variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>

      <AlertDialog open={deleteId !== null} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogTitle>
            {deleteType === "soft" ? "Soft Delete Candidate" : "Permanently Delete Candidate"}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {deleteType === "soft"
              ? "This candidate will be marked as deleted but can be restored later."
              : "This action cannot be undone. The candidate will be permanently removed."}
          </AlertDialogDescription>
          <div className="flex gap-4 justify-end">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className={deleteType === "hard" ? "bg-destructive text-white hover:bg-destructive/90" : ""}
            >
              {deleteType === "soft" ? "Soft Delete" : "Permanently Delete"}
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
