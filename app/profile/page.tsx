import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default async function ProfileIndex() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) redirect("/auth/login")

  return (
    <div className="container mx-auto p-6">
      <Card className="mx-auto max-w-xl">
        <CardHeader>
          <CardTitle className="text-2xl">Profile</CardTitle>
          <CardDescription>Manage your profile details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Link href="/profile/add" className="inline-block rounded-md bg-primary px-4 py-2 text-primary-foreground">Add Profile</Link>
          <Link href="/profile/update" className="inline-block rounded-md border px-4 py-2">Edit Profile</Link>
        </CardContent>
      </Card>
    </div>
  )
}


