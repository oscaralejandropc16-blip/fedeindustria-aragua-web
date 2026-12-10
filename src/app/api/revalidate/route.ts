import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'
import { createClient } from '@/utils/supabase/server'

type RevalidateScope =
  | 'home'
  | 'empresas'
  | 'eventos'
  | 'noticias'
  | 'aliados'
  | 'directiva'
  | 'identidad'
  | 'all'

export async function POST(request: NextRequest) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let scope: RevalidateScope = 'all'
  let noticiaId: string | number | undefined

  try {
    const body = await request.json()
    if (body?.scope) scope = body.scope
    if (body?.id) noticiaId = body.id
  } catch {
    // Cuerpo vacío usa scope = 'all'
  }

  switch (scope) {
    case 'home':
      revalidateTag('site-config', { expire: 0 })
      revalidatePath('/', 'layout')
      break
    case 'empresas':
      revalidatePath('/')
      revalidatePath('/directorio')
      break
    case 'eventos':
      revalidatePath('/')
      revalidatePath('/eventos')
      break
    case 'noticias':
      revalidateTag('noticias', { expire: 0 })
      if (noticiaId) {
        revalidateTag(`noticia-${noticiaId}`, { expire: 0 })
        revalidatePath(`/noticias/${noticiaId}`)
      } else {
        revalidatePath('/noticias/[id]', 'page')
      }
      revalidatePath('/')
      revalidatePath('/noticias')
      revalidatePath('/sitemap.xml')
      break
    case 'aliados':
      revalidatePath('/')
      break
    case 'directiva':
      revalidatePath('/nosotros')
      break
    case 'identidad':
      revalidateTag('site-config', { expire: 0 })
      revalidatePath('/nosotros')
      break
    case 'all':
    default:
      revalidateTag('site-config', { expire: 0 })
      revalidateTag('noticias', { expire: 0 })
      revalidatePath('/', 'layout')
      revalidatePath('/noticias/[id]', 'page')
      revalidatePath('/sitemap.xml')
      break
  }

  return NextResponse.json({ revalidated: true, scope })
}
