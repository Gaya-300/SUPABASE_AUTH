import { supabase } from "./supabase/client"
import type { User } from "@supabase/supabase-js"

export interface UserProfile {
  id: string
  email: string | null
  full_name?: string | null
  created_at: string
}

export class UserService {
  static async createUserProfile(user: User, fullName: string) {
    

    try {
      const { data, error } = await supabase
        .from("user_profiles")
        .insert([
          {
            id: user.id,
            email: user.email,
            full_name: fullName,
            created_at: new Date().toISOString(),
          },
        ])
        .select()
        .single()

      if (error) {
        console.error("Error creating user profile:", error)
        return null
      }

      return data
    } catch (error) {
      console.error("Error creating user profile:", error)
      return null
    }
  }

  static async getUserProfile(userId: string) {
    

    try {
      const { data, error } = await supabase.from("user_profiles").select("*").eq("id", userId).single()

      if (error) {
        console.error("Error fetching user profile:", error)
        return null
      }

      return data
    } catch (error) {
      console.error("Error fetching user profile:", error)
      return null
    }
  }
}
