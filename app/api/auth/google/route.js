import { supabase } from '../../../../lib/supabase'
import { redirect } from 'next/navigation'

export async function GET(request) {
  const { data } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/callback` }
  })
  return redirect(data.url)
}