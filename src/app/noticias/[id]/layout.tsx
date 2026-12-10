import type { Metadata } from 'next'
import { getNoticiaById } from '@/lib/site-data'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  if (!id) {
    return { title: 'Noticia | Fedeindustria Aragua' }
  }

  try {
    const noticia = await getNoticiaById(id)

    if (!noticia) {
      return {
        title: 'Noticia no encontrada | Fedeindustria Aragua',
      }
    }

    const title = noticia.titulo
    const description = noticia.resumen || 'Artículo publicado por Fedeindustria Aragua.'
    const image = noticia.imagen_url || 'https://www.fedeindustriaragua.org.ve/logo.png'

    return {
      title,
      description,
      alternates: {
        canonical: `https://www.fedeindustriaragua.org.ve/noticias/${id}`,
      },
      openGraph: {
        title,
        description,
        url: `https://www.fedeindustriaragua.org.ve/noticias/${id}`,
        type: 'article',
        images: [
          {
            url: image,
            alt: noticia.titulo,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [image],
      },
    }
  } catch {
    return {
      title: 'Noticia | Fedeindustria Aragua',
    }
  }
}

export default function NoticiaLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
