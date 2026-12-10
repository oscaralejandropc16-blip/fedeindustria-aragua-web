import { cache } from 'react'
import { unstable_cache } from 'next/cache'
import { createPublicClient } from '@/utils/supabase/public'

export interface ContactData {
  telefono_1: string
  telefono_2: string
  telefono_3: string
  email_1: string
  email_2: string
  direccion: string
}

export interface SiteConfig {
  titulo: string
  subtitulo: string
  video_url: string
  logo_url: string
  mision: string
  vision: string
  contactData: ContactData
}

const SUPABASE_BUNDLED_LOGO_URL =
  'https://ookbqfgsbwvnjqmdgmal.supabase.co/storage/v1/object/public/media_institucional/imagenes/home-logo-1780514563982.png'

export const DEFAULT_CONTACT_DATA: ContactData = {
  telefono_1: '0242-6888183',
  telefono_2: '0424-5401990',
  telefono_3: '0414-4677830',
  email_1: 'fedeindustriaregistroaragua@gmail.com',
  email_2: 'fedeindustriaaragua@gmail.com',
  direccion: 'Av. Las Delicias, Centro Empresarial, Piso 3. Maracay, Edo. Aragua.',
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  titulo: 'Conectamos el Futuro de la Industria',
  subtitulo:
    'Únete a la red empresarial más sólida de la región central. Innovación, representación y crecimiento para tu empresa.',
  video_url: '/video-industrial.mp4',
  logo_url: '/logo.png',
  mision: 'Respaldar la industria aragueña con fé y alianzas para el progreso',
  vision: 'Liderar la transformación industrial en el estado Aragua.',
  contactData: DEFAULT_CONTACT_DATA,
}

function resolveLogoUrl(logoUrl?: string | null): string {
  if (!logoUrl || logoUrl === SUPABASE_BUNDLED_LOGO_URL) {
    return '/logo.png'
  }
  return logoUrl
}

const fetchSiteConfigFromDb = unstable_cache(
  async (): Promise<SiteConfig> => {
    const supabase = createPublicClient()
    if (!supabase) return DEFAULT_SITE_CONFIG

    try {
      const { data } = await supabase
        .from('configuracion_home')
        .select(
          'titulo, subtitulo, video_url, logo_url, telefono_1, telefono_2, telefono_3, email_1, email_2, direccion, mision, vision'
        )
        .eq('id', 1)
        .single()

      if (!data) return DEFAULT_SITE_CONFIG

      return {
        titulo: data.titulo || DEFAULT_SITE_CONFIG.titulo,
        subtitulo: data.subtitulo || DEFAULT_SITE_CONFIG.subtitulo,
        video_url: data.video_url || DEFAULT_SITE_CONFIG.video_url,
        logo_url: resolveLogoUrl(data.logo_url),
        mision: data.mision || DEFAULT_SITE_CONFIG.mision,
        vision: data.vision || DEFAULT_SITE_CONFIG.vision,
        contactData: {
          telefono_1: data.telefono_1 ?? DEFAULT_CONTACT_DATA.telefono_1,
          telefono_2: data.telefono_2 ?? DEFAULT_CONTACT_DATA.telefono_2,
          telefono_3: data.telefono_3 ?? DEFAULT_CONTACT_DATA.telefono_3,
          email_1: data.email_1 ?? DEFAULT_CONTACT_DATA.email_1,
          email_2: data.email_2 ?? DEFAULT_CONTACT_DATA.email_2,
          direccion: data.direccion ?? DEFAULT_CONTACT_DATA.direccion,
        },
      }
    } catch {
      return DEFAULT_SITE_CONFIG
    }
  },
  ['site-config-v1'],
  { revalidate: 43200, tags: ['site-config'] }
)

export const getCachedSiteConfig = cache(fetchSiteConfigFromDb)

export interface NoticiaDetalle {
  id: number
  titulo: string
  resumen: string
  contenido_completo: string | null
  fecha_publicacion: string
  imagen_url: string | null
  galeria_urls: string[] | null
}

export const getNoticiaById = cache(async (id: string): Promise<NoticiaDetalle | null> => {
  const fetchCached = unstable_cache(
    async (): Promise<NoticiaDetalle | null> => {
      const supabase = createPublicClient()
      if (!supabase) return null

      const { data, error } = await supabase
        .from('noticias')
        .select('id, titulo, resumen, contenido_completo, fecha_publicacion, imagen_url, galeria_urls')
        .eq('id', id)
        .single()

      if (error || !data) return null
      return data as NoticiaDetalle
    },
    ['noticia-by-id', id],
    { revalidate: 43200, tags: ['noticias', `noticia-${id}`] }
  )

  return fetchCached()
})
