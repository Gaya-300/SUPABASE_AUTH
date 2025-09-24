"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card"
import { Button } from "../../../components/ui/button"
import { LogoutButton } from "../../../components/logout-button"
import { useAuth } from "../../../components/auth-provider"
import { UserService } from "../../../lib/user-service"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useEffect, useState } from "react"
import type { UserProfile } from "../../../lib/user-service"

export default function SignUpSuccessPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)

  useEffect(() => {
    if (user) {
      UserService.getUserProfile(user.id).then(setUserProfile)
    }
  }, [user])

  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Thank you for signing up!</CardTitle>
              <CardDescription>Check your email to confirm</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                You&apos;ve successfully signed up. Please check your email to confirm your account before signing in.
              </p>
              
              {user && (
                <div className="space-y-3">
                  <p className="text-sm text-green-600 font-medium">
                    You are currently signed in as: {user.email}
                  </p>
                  {userProfile && (
                    <div className="text-sm text-muted-foreground">
                      <p>Welcome, {userProfile.full_name || 'User'}!</p>
                      <p>Your profile has been created successfully.</p>
                    </div>
                  )}
                  <div className="flex flex-col gap-2">
                    <Button asChild className="w-full">
                      <Link href="/dashboard">
                        Go to Dashboard
                      </Link>
                    </Button>
                    <LogoutButton />
                  </div>
                </div>
              )}
              
              {!user && (
                <div className="space-y-3">
                  <Button asChild className="w-full">
                    <Link href="/auth/login">
                      Sign In
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full">
                    <Link href="/auth/sign-up">
                      Create Another Account
                    </Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
