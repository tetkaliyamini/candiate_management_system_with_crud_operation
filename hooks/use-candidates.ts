"use client"

import useSWR from "swr"
import { useAuth } from "./use-auth"

interface Candidate {
  id: number
  name: string
  email: string
  experienceYears: number
  skills: string
  location: string
  status: string
  isDeleted: number
}

const fetcher = async (url: string, token: string) => {
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error("Failed to fetch")
  return res.json()
}

export function useCandidates(page = 1, size = 10, search = "", status = "") {
  const { token } = useAuth()
  const params = new URLSearchParams({ page: page.toString(), size: size.toString(), search, status })
  const url = `/api/candidates?${params}`

  const { data, error, isLoading, mutate } = useSWR(token ? [url, token] : null, ([url, token]) => fetcher(url, token))

  return {
    candidates: data?.data || [],
    page: data?.page || 1,
    total: data?.total || 0,
    totalPages: data?.totalPages || 1,
    isLoading,
    error,
    mutate,
  }
}
