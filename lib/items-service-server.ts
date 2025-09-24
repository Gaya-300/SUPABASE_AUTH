import { createClient } from "@/lib/supabase/server"

export interface Item {
  id: string
  user_id: string
  title: string
  note?: string | null
  created_at: string
}

export class ItemsServiceServer {
  static async list(userId: string): Promise<Item[]> {
    const supabase = await createClient()
    const { data } = await supabase.from('items').select('*').eq('user_id', userId).order('created_at', { ascending: false })
    return (data as Item[]) || []
  }

  static async create(userId: string, values: { title: string; note?: string }): Promise<Item | null> {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('items')
      .insert({ user_id: userId, title: values.title, note: values.note ?? null })
      .select()
      .single()
    if (error) return null
    return data as Item
  }

  static async update(userId: string, id: string, values: { title?: string; note?: string | null }): Promise<Item | null> {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('items')
      .update(values)
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single()
    if (error) return null
    return data as Item
  }

  static async remove(userId: string, id: string): Promise<boolean> {
    const supabase = await createClient()
    const { error } = await supabase.from('items').delete().eq('id', id).eq('user_id', userId)
    return !error
  }
}


