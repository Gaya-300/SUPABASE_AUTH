"use server"

import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default async function ChangePasswordPage() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) redirect("/auth/login")

  async function action(formData: FormData) {
    "use server"
    const password = String(formData.get("password") || "")
    await supabase.auth.updateUser({ password })
    redirect("/dashboard")
  }

  return (
    <div className="container mx-auto p-6">
      <Card className="mx-auto max-w-xl">
        <CardHeader>
          <CardTitle className="text-2xl">Change Password</CardTitle>
          <CardDescription>Set a new password for your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={action} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm">New password</label>
              <input name="password" type="password" className="w-full rounded-md border bg-card px-3 py-2" required />
            </div>
            <Button type="submit" className="bg-primary hover:bg-primary/90">Save</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}


