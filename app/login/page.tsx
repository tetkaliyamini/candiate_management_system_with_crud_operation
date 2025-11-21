"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { AuthForm } from "@/components/auth-form"
import Link from "next/link"

export default function LoginPage() {
  const router = useRouter()
  const { token } = useAuth()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (token) {
      router.push("/dashboard")
    }
  }, [token, router])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center animate-in fade-in slide-in-from-top">
          <div className="inline-block w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
            <span className="text-white font-bold text-xl">CM</span>
          </div>
          <h1 className="text-3xl font-bold mb-2">Candidate Manager</h1>
          <p className="text-muted-foreground">Streamline your hiring process</p>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom" style={{ animationDelay: "100ms" }}>
          <AuthForm isLogin={true} />
        </div>

        <div className="text-center mt-6 animate-in fade-in" style={{ animationDelay: "200ms" }}>
          <p className="text-sm text-muted-foreground">
            No account?{" "}
            <Link href="/register" className="text-primary font-semibold hover:underline transition-colors">
              Create one now
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
