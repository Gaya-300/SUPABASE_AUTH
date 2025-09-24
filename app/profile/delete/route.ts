import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { UserServiceServer } from "@/lib/user-service-server"

export async function POST() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) return NextResponse.json({ ok: false }, { status: 401 })
  await UserServiceServer.deleteUserProfile(data.user.id)
  return NextResponse.json({ ok: true })
}


