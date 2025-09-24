"use client"

import type React from "react"

import { supabase } from "../../../lib/supabase/client"
import { Button } from "../../../components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card"
import { Input } from "../../../components/ui/input"
import { Label } from "../../../components/ui/label"
import { LogoutButton } from "../../../components/logout-button"
import { useAuth } from "../../../components/auth-provider"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [info, setInfo] = useState<string | null>(null)
  const router = useRouter()
  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      router.push("/dashboard")
    }
  }, [user, router])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      if (error) throw error
      router.push("/dashboard")
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const handleForgot = async () => {
    setError(null)
    setInfo(null)
    if (!email) {
      setError("Enter your email first")
      return
    }
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: typeof window !== "undefined" ? `${window.location.origin}/auth/login` : undefined,
      })
      if (error) throw error
      setInfo("Password reset email sent")
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to send reset email")
    }
  }

  const signInWithProvider = async (provider: "google" | "facebook" | "linkedin_oidc") => {
    try {
      await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: typeof window !== "undefined" ? `${window.location.origin}/dashboard` : undefined },
      })
    } catch (e) {
      // noop
    }
  }

  return (
    <div
      className="relative flex min-h-svh w-full items-center justify-center p-6 md:p-10 bg-cover bg-center bg-ff1b6b"
      style={{ backgroundImage: "url('https://i.ytimg.com/vi/dBJX1T2BQnE/maxresdefault.jpg')" }}
    >
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px]" />
        <div className="absolute left-1/2 top-1/2 size-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" />
      </div>
      <div className="w-full max-w-sm animate-in fade-in-0 slide-in-from-bottom-4 duration-300">
        <Card className="overflow-hidden border-primary/20 shadow-xl">
          <div className="p-6 md:p-8">
            <div className="mb-6 text-center">
              <h1 className="text-2xl font-semibold tracking-tight">Welcome!</h1>
              <p className="text-sm text-muted-foreground">Sign in to your account</p>
            </div>
            <CardContent className="p-0">
              {user ? (
                <div className="space-y-4">
                  <p className="text-sm text-green-600 font-medium">You are already signed in as: {user.email}</p>
                  <div className="flex flex-col gap-2">
                    <Button className="w-full bg-primary hover:bg-primary/90" onClick={() => router.push("/dashboard")}>Go to Dashboard</Button>
                    <LogoutButton />
                  </div>
                </div>
              ) : (
                <form onSubmit={handleLogin}>
                  <div className="flex flex-col gap-5">
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="m@example.com"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                    {error && <p className="text-sm text-red-500">{error}</p>}
                    {info && <p className="text-sm text-green-600">{info}</p>}
                    <div className="flex items-center justify-end text-sm">
                      <button type="button" className="text-primary hover:text-primary/90" onClick={handleForgot}>
                        Forgot Password?
                      </button>
                    </div>
                  </div>
                  <div className="mt-6 flex justify-center gap-2">
                    <Button type="submit" className="bg-primary hover:bg-primary/90">
                      SIGN IN
                    </Button>
                    <Button asChild variant="outline">
                      <Link href="/auth/sign-up">SIGN UP</Link>
                    </Button>
                  </div>
                  <div className="mt-6 text-center text-sm">
                    <p className="mb-3 text-muted-foreground">Or continue with</p>
                    <div className="flex items-center justify-center gap-3">
                      <button
                        type="button"
                        aria-label="Continue with Facebook"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border bg-card shadow"
                        onClick={() => signInWithProvider("facebook")}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="h-5 w-5"
                        >
                          <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.1 3-3.1.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.2l-.3 3h-1.9v7A10 10 0 0 0 22 12" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        aria-label="Continue with Google"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border bg-card shadow"
                        onClick={() => signInWithProvider("google")}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                          <path
                            fill="#EA4335"
                            d="M12 10.2v3.7h5.2c-.2 1.2-1.4 3.5-5.2 3.5-3.1 0-5.6-2.6-5.6-5.7s2.5-5.7 5.6-5.7c1.8 0 3 .8 3.7 1.5l2.5-2.4C16.9 3.3 14.7 2.4 12 2.4 6.9 2.4 2.8 6.5 2.8 11.7S6.9 21 12 21c6.8 0 9.4-4.7 9.4-7.1 0-.5-.1-.8-.1-1.1H12Z"
                          />
                          <path
                            fill="#4285F4"
                            d="M12 10.2v3.7h5.2c-.5 2.5-2.9 4.3-5.2 4.3-3.1 0-5.6-2.6-5.6-5.7 0-.9.2-1.7.6-2.4l-3.4-2.6C2.8 9.3 2.8 10.5 2.8 11.7 2.8 17 6.9 21 12 21c6.8 0 9.4-4.7 9.4-7.1 0-.5-.1-.8-.1-1.1H12Z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M6.4 10.1A5.6 5.6 0 0 1 12 5.9c1.8 0 3 .8 3.7 1.5l2.5-2.4C16.9 3.3 14.7 2.4 12 2.4c-3.4 0-6.3 1.8-7.9 4.5l2.3 3.2Z"
                          />
                          <path
                            fill="#34A853"
                            d="M12 21c2.8 0 5.1-.9 6.9-2.5l-3.2-2.5c-.9.5-2.1 1-3.7 1-2.3 0-4.6-1.8-5.2-4.3l-3.4 2.6C5 18.8 8.1 21 12 21Z"
                          />
                        </svg>
                      </button>
                      <button
                        type="button"
                        aria-label="Continue with LinkedIn"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border bg-card shadow"
                        onClick={() => signInWithProvider("linkedin_oidc")}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="h-5 w-5"
                        >
                          <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.86-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.35V9h3.41v1.56h.05c.47-.89 1.61-1.83 3.31-1.83 3.54 0 4.19 2.33 4.19 5.36v6.35ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </CardContent>
          </div>
        </Card>
      </div>
    </div>
  )
}
