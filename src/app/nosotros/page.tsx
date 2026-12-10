import { createPublicClient } from '@/utils/supabase/public'
import { getCachedSiteConfig } from '@/lib/site-data'
import NosotrosClient, { type DirectivaItem } from '@/components/NosotrosClient'

export const revalidate = 43200

const DEFAULT_DIRECTIVA: DirectivaItem[] = [
  {
    id: 1,
    nombre: 'Florimar Ontiveros',
    cargo: 'Presidenta de Fedeindustria Aragua',
    imagen_url:
      'https://ookbqfgsbwvnjqmdgmal.supabase.co/storage/v1/object/public/media_institucional/directiva/1780931041514-hrpxb46a7r.png',
    orden: 1,
  },
]

export default async function NosotrosPage() {
  const [siteConfig, directiva] = await Promise.all([
    getCachedSiteConfig(),
    (async (): Promise<DirectivaItem[]> => {
      const supabase = createPublicClient()
      if (!supabase) return DEFAULT_DIRECTIVA

      const { data } = await supabase
        .from('junta_directiva')
        .select('id, nombre, cargo, imagen_url, orden')
        .order('orden', { ascending: true })

      return data && data.length > 0 ? (data as DirectivaItem[]) : DEFAULT_DIRECTIVA
    })(),
  ])

  return (
    <NosotrosClient
      directiva={directiva}
      mision={siteConfig.mision}
      vision={siteConfig.vision}
    />
  )
}
