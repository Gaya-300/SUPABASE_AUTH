import { createClient } from "@/lib/supabase/server"
import type { User } from "@supabase/supabase-js"

export interface UserProfile {
  id: string
  auth_id: string
  email: string
  full_name?: string
  created_at: string
}

export class UserServiceServer {
  // Server-side methods
  static async ensureUserProfile(authUser: User): Promise<UserProfile | null> {
    const supabase = await createClient()
    try {
      const { data: existing } = await supabase
        .from('users')
        .select('*')
        .eq('auth_id', authUser.id)
        .maybeSingle()

      if (existing) return existing as UserProfile

      const { data, error } = await supabase
        .from('users')
        .insert({ auth_id: authUser.id, email: authUser.email!, full_name: null })
        .select()
        .single()
      if (error) return null
      return data as UserProfile
    } catch (e) {
      return null
    }
  }
  static async getUserProfile(authId: string): Promise<UserProfile | null> {
    const supabase = await createClient()
    
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('auth_id', authId)
        .single()

      if (error) {
        console.error('Error fetching user profile:', error)
        return null
      }

      return data
    } catch (error) {
      console.error('Error fetching user profile:', error)
      return null
    }
  }

  static async createUserProfile(authUser: User, fullName?: string): Promise<UserProfile | null> {
    const supabase = await createClient()
    
    try {
      const { data, error } = await supabase
        .from('users')
        .insert({
          auth_id: authUser.id,
          email: authUser.email!,
          full_name: fullName || null,
        })
        .select()
        .single()

      if (error) {
        console.error('Error creating user profile:', error)
        return null
      }

      return data
    } catch (error) {
      console.error('Error creating user profile:', error)
      return null
    }
  }

  static async updateUserProfile(authId: string, updates: Partial<Pick<UserProfile, 'full_name'>>): Promise<UserProfile | null> {
    const supabase = await createClient()
    
    try {
      const { data, error } = await supabase
        .from('users')
        .update(updates)
        .eq('auth_id', authId)
        .select()
        .single()

      if (error) {
        console.error('Error updating user profile:', error)
        return null
      }

      return data
    } catch (error) {
      console.error('Error updating user profile:', error)
      return null
    }
  }

  static async deleteUserProfile(authId: string): Promise<boolean> {
    const supabase = await createClient()
    const { error } = await supabase.from('users').delete().eq('auth_id', authId)
    return !error
  }
}

