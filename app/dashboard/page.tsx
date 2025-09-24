"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase/client"
import { useAuth } from "@/components/auth-provider"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

type Email = {
  id: number
  address: string
  created_at: string
  user_id: string
}

export default function Dashboard() {
  const { user } = useAuth()
  const router = useRouter()
  const [emails, setEmails] = useState<Email[]>([])
  const [newEmail, setNewEmail] = useState("")
  const [editId, setEditId] = useState<number | null>(null)
  const [editValue, setEditValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!user) {
      router.push("/auth/login")
    } else {
      fetchEmails()
    }
  }, [user, router])

  async function fetchEmails() {
    try {
      const { data, error } = await supabase
        .from("emails")
        .select("*")
        .eq("user_id", user?.id)
        .order("created_at", { ascending: true })
      
      if (error) throw error
      setEmails(data || [])
    } catch (error) {
      console.error("Error fetching emails:", error)
    }
  }

  async function addEmail(e: React.FormEvent) {
    e.preventDefault()
    if (!newEmail || !user) return
    
    setIsLoading(true)
    try {
      const { error } = await supabase
        .from("emails")
        .insert({ 
          address: newEmail,
          user_id: user.id 
        })
      
      if (error) throw error
      
      fetchEmails()
      setNewEmail("")
    } catch (error) {
      console.error("Error adding email:", error)
    } finally {
      setIsLoading(false)
    }
  }

  async function updateEmail(id: number) {
    if (!editValue || !user) return
    
    setIsLoading(true)
    try {
      const { error } = await supabase
        .from("emails")
        .update({ 
          address: editValue,
          updated_at: new Date().toISOString()
        })
        .eq("id", id)
        .eq("user_id", user.id)
      
      if (error) throw error
      
      setEditId(null)
      setEditValue("")
      fetchEmails()
    } catch (error) {
      console.error("Error updating email:", error)
    } finally {
      setIsLoading(false)
    }
  }

  async function deleteEmail(id: number) {
    if (!user) return
    
    setIsLoading(true)
    try {
      const { error } = await supabase
        .from("emails")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id)
      
      if (error) throw error
      
      fetchEmails()
    } catch (error) {
      console.error("Error deleting email:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut()
      router.push("/auth/login")
    } catch (error) {
      console.error("Error logging out:", error)
    }
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <div className="flex items-center gap-2">
            <span className="text-gray-600">{user.email}</span>
            <Button 
              variant="destructive" 
              onClick={handleLogout}
              disabled={isLoading}
            >
              Logout
            </Button>
          </div>
        </div>

        <Card className="p-6 mb-8">
          <form onSubmit={addEmail} className="flex gap-4">
            <Input
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="Enter email address"
              className="flex-1"
              disabled={isLoading}
            />
            <Button 
              type="submit" 
              disabled={isLoading || !newEmail}
            >
              Add
            </Button>
          </form>
        </Card>

        <div className="space-y-4">
          {emails.map((email) => (
            <Card key={email.id} className="p-4">
              {editId === email.id ? (
                <div className="flex gap-4">
                  <Input
                    type="email"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    className="flex-1"
                    disabled={isLoading}
                  />
                  <Button 
                    onClick={() => updateEmail(email.id)}
                    disabled={isLoading || !editValue}
                  >
                    Save
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setEditId(null)
                      setEditValue("")
                    }}
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{email.address}</p>
                    <p className="text-sm text-gray-500">
                      Added on {new Date(email.created_at).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setEditId(email.id)
                        setEditValue(email.address)
                      }}
                      disabled={isLoading}
                    >
                      Edit
                    </Button>
                    <Button 
                      variant="destructive"
                      onClick={() => deleteEmail(email.id)}
                      disabled={isLoading}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}