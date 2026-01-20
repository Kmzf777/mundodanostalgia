'use server'

import { supabase } from '@/lib/supabase'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

const SITE_ID = '6ee3af79-4ea5-4022-aed0-411df7c19251'

export async function login(formData: FormData) {
  const user = formData.get('user') as string
  const password = formData.get('password') as string

  if (!user || !password) {
    return { error: 'Por favor preencha todos os campos' }
  }

  const { data, error } = await supabase
    .from('admin_pages_vistra')
    .select('*')
    .eq('user', user)
    .eq('password', password)
    .eq('id', SITE_ID)
    .single()

  if (error || !data) {
    return { error: 'Credenciais inválidas' }
  }

  // Set cookie
  const cookieStore = await cookies()
  cookieStore.set('admin_session', 'true', { 
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 // 1 day
  })

  redirect('/admin')
}

export async function logout() {
  const cookieStore = await cookies()
  cookieStore.delete('admin_session')
  redirect('/admin')
}

export async function updateConfig(formData: FormData) {
  const cookieStore = await cookies()
  const session = cookieStore.get('admin_session')

  if (!session) {
    return { error: 'Não autorizado' }
  }

  const pricing = formData.get('pricing') as string
  const url = formData.get('url') as string

  const { error } = await supabase
    .from('admin_pages_vistra')
    .update({ pricing, url })
    .eq('id', SITE_ID)

  if (error) {
    return { error: 'Erro ao atualizar' }
  }

  revalidatePath('/')
  return { success: 'Configurações atualizadas com sucesso' }
}

export async function getConfig() {
  const { data, error } = await supabase
    .from('admin_pages_vistra')
    .select('pricing, url')
    .eq('id', SITE_ID)
    .single()

  if (error) {
    return null
  }

  return data
}
