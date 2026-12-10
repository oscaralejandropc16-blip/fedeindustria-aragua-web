import { createPublicClient } from '@/utils/supabase/public'
import { getNoticiaById } from '@/lib/site-data'
import NoticiaDetalleClient from '@/components/NoticiaDetalleClient'

export const revalidate = 43200

export async function generateStaticParams() {
  const supabase = createPublicClient()
  if (!supabase) return []

  const { data } = await supabase
    .from('noticias')
    .select('id')
    .order('id', { ascending: false })
    .limit(100)

  return (data || []).map((item) => ({
    id: String(item.id),
  }))
}

export default async function NoticiaPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const noticia = id ? await getNoticiaById(id) : null

  return <NoticiaDetalleClient noticia={noticia} />
}
