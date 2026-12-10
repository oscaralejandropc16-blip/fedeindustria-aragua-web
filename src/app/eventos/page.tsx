import type { Metadata } from 'next'
import { createPublicClient } from '@/utils/supabase/public'
import EventosClient, { type EventoItem } from '@/components/EventosClient'

export const revalidate = 43200

export const metadata: Metadata = {
  title: 'Eventos y Encuentros Empresariales',
  description:
    'Conoce los próximos eventos, ruedas de negocios, foros, exposiciones y talleres organizados por Fedeindustria Aragua.',
  keywords: [
    'Eventos Fedeindustria Aragua',
    'Ruedas de negocios Aragua',
    'Expo empresarial Maracay',
    'Foros industriales Aragua',
    'Capacitación empresarial Venezuela',
  ],
  alternates: {
    canonical: 'https://www.fedeindustriaragua.org.ve/eventos',
  },
  openGraph: {
    title: 'Eventos y Encuentros Empresariales | Fedeindustria Aragua',
    description: 'Participa en los eventos y actividades empresariales de referencia en el estado Aragua.',
    url: 'https://www.fedeindustriaragua.org.ve/eventos',
  },
}

export default async function EventosPage() {
  const supabase = createPublicClient()
  let eventos: EventoItem[] = []

  if (supabase) {
    const { data } = await supabase
      .from('eventos')
      .select('id, titulo, descripcion, fecha, fecha_fin, imagen_url, link_detalles, link_mapa, ubicacion, orden')
      .order('orden', { ascending: true })
      .order('fecha', { ascending: false })

    if (data) eventos = data as EventoItem[]
  }

  return <EventosClient eventos={eventos} />
}
