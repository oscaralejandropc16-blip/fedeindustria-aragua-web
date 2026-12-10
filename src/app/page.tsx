import { createPublicClient } from '@/utils/supabase/public'
import { getCachedSiteConfig } from '@/lib/site-data'
import HomeClient from '@/components/HomeClient'
import type { InstagramPreviewPost } from '@/components/InstagramSection'

// Revalidación estática cada 12 horas (y bajo demanda al editar en el panel)
export const revalidate = 43200

export default async function Home() {
  const supabase = createPublicClient()
  const siteConfig = await getCachedSiteConfig()

  const configHome = {
    titulo: siteConfig.titulo,
    subtitulo: siteConfig.subtitulo,
    video_url: siteConfig.video_url,
  }

  if (!supabase) {
    return (
      <HomeClient
        configHome={configHome}
        empresas={[]}
        eventos={[]}
        noticias={[]}
        aliadosLogos={['/logo.png']}
        instagramPosts={[]}
      />
    )
  }

  const [
    { data: empresas },
    { data: eventos },
    { data: noticias },
    { data: aliados },
    { data: instagramPosts },
  ] = await Promise.all([
    supabase
      .from('empresas_afiliadas')
      .select('id, nombre, logo_url, rubro, estatus_membresia')
      .eq('estatus_membresia', 'Activa')
      .order('orden', { ascending: true })
      .order('id', { ascending: false })
      .limit(3),
    supabase
      .from('eventos')
      .select('id, titulo, descripcion, fecha, fecha_fin, imagen_url')
      .order('orden', { ascending: true })
      .order('fecha', { ascending: false })
      .limit(2),
    supabase
      .from('noticias')
      .select('id, titulo, resumen, fecha_publicacion, imagen_url')
      .order('orden', { ascending: true })
      .order('fecha_publicacion', { ascending: false })
      .limit(3),
    supabase
      .from('aliados')
      .select('logo_url')
      .order('orden', { ascending: true })
      .order('id', { ascending: false })
      .limit(10),
    supabase
      .from('eventos')
      .select('id, titulo, fecha, imagen_url, link_detalles')
      .ilike('link_detalles', '%instagram.com%')
      .not('imagen_url', 'is', null)
      .order('orden', { ascending: true })
      .order('fecha', { ascending: false })
      .limit(4),
  ])

  const aliadosLogos =
    aliados && aliados.length > 0 ? aliados.map((a) => a.logo_url) : ['/logo.png']

  return (
    <HomeClient
      configHome={configHome}
      empresas={empresas || []}
      eventos={eventos || []}
      noticias={noticias || []}
      aliadosLogos={aliadosLogos}
      instagramPosts={(instagramPosts as InstagramPreviewPost[]) || []}
    />
  )
}
