import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { UserServiceServer } from "@/lib/user-service-server"

export default async function UpdateProfilePage() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) redirect("/auth/login")

  const profile = await UserServiceServer.getUserProfile(data.user.id)

  async function action(formData: FormData) {
    'use server'
    const fullName = String(formData.get('full_name') || '')
    await UserServiceServer.updateUserProfile(data.user.id, { full_name: fullName })
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/dashboard')
    redirect('/dashboard')
  }

  return (
    <div className="container mx-auto p-6">
      <Card className="mx-auto max-w-xl">
        <CardHeader>
          <CardTitle className="text-2xl">Edit Profile</CardTitle>
          <CardDescription>Update your profile details</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={action} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm">Full name</label>
              <input name="full_name" className="w-full rounded-md border bg-card px-3 py-2" placeholder="Your name" defaultValue={profile?.full_name || ''} required />
            </div>
            <Button type="submit" className="bg-primary hover:bg-primary/90">Save</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}


