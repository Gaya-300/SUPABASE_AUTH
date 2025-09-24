"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { UserService } from "@/lib/user-service"

interface Props {
  initialName?: string | null
  userId: string
}

export function ProfileMenu({ initialName, userId }: Props) {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  return (
    <div className="relative">
      <button
        aria-label="Open profile menu"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground",
          "ring-2 ring-primary/30 shadow hover:shadow-md transition-shadow"
        )}
        title={initialName || "Profile"}
      >
        <span className="select-none text-sm font-semibold">
          {(initialName?.[0] || "U").toUpperCase()}
        </span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-md border bg-card shadow-xl animate-in fade-in-0 zoom-in-95">
          <div className="p-2">
            <Button asChild className="w-full justify-start bg-primary hover:bg-primary/90">
              <a href="/profile/add">Add Profile</a>
            </Button>
          </div>
          <div className="p-2">
            <Button asChild variant="outline" className="w-full justify-start">
              <a href="/profile/update">Edit Profile</a>
            </Button>
          </div>
          <div className="p-2">
            <Button
              variant="destructive"
              className="w-full justify-start"
              onClick={async () => {
                const confirmed = window.confirm("This will delete your profile data and sign you out. Continue?")
                if (!confirmed) return
                const supabase = createClient()
                const { data: { user } } = await supabase.auth.getUser()
                if (user) {
                  await fetch('/profile/delete', { method: 'POST' })
                  await supabase.auth.signOut()
                  router.push('/auth/login')
                }
              }}
            >
              Delete Profile & Sign out
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}


