"use client"

import Image from 'next/image'
import { ArrowUpRightIcon } from 'lucide-react'
import { motion } from 'framer-motion'

export interface InstagramPreviewPost {
  id: number
  titulo: string
  fecha: string
  imagen_url: string
  link_detalles: string
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.12-3.44-3.17-3.8-5.46-.4-2.51.62-5.18 2.6-6.66 1.1-.81 2.45-1.19 3.81-1.2v4.06c-.85.04-1.74.22-2.39.81-.95.84-1.28 2.29-.86 3.48.45 1.35 1.88 2.31 3.29 2.19 1.45-.11 2.58-1.43 2.52-2.88V.02z" />
    </svg>
  )
}

export default function InstagramSection({ posts = [] }: { posts: InstagramPreviewPost[] }) {
  const formatShortDate = (dateStr: string) => {
    const d = new Date(dateStr)
    if (isNaN(d.getTime())) return ''
    return d.toLocaleDateString('es-VE', {
      timeZone: 'UTC',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden border-t border-slate-200/70">
      {/* Sutil iluminación ambiental */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-12">
        {/* Tarjeta de Cabecera / Perfil Oficial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            {/* Avatar con aro degradado estilo Instagram */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl p-[3px] bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] shadow-md shrink-0">
              <div className="w-full h-full bg-white rounded-[13px] flex items-center justify-center p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/icon.png"
                  alt="Fedeindustria Aragua en Instagram"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-50 border border-pink-100 text-pink-700 text-xs font-bold uppercase tracking-wider">
                <InstagramIcon className="w-3.5 h-3.5" />
                Comunidad Digital
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
                Síguenos en Instagram
              </h2>
              <p className="text-sm sm:text-base text-slate-500 font-medium max-w-xl">
                <span className="font-bold text-[#002b7f]">@fedeindustriaragua</span> · Cobertura de eventos, encuentros gremiales y actividad empresarial en Aragua.
              </p>
            </div>
          </div>

          {/* Botones Sociales */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://www.instagram.com/fedeindustriaragua/"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-6 py-3 rounded-full bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] hover:brightness-110 text-white font-bold text-sm inline-flex items-center gap-2 shadow-lg shadow-pink-500/20 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Seguir a @fedeindustriaragua</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </a>

            <a
              href="https://www.tiktok.com/@fedeindustriaragua"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Seguir a Fedeindustria Aragua en TikTok"
              className="min-h-[44px] px-5 py-3 rounded-full bg-slate-100 hover:bg-slate-200/80 text-slate-700 hover:text-slate-900 border border-slate-200 font-bold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <TikTokIcon className="w-4 h-4" />
              <span>TikTok</span>
            </a>
          </div>
        </motion.div>

        {/* Cuadrícula de Preview (4 tarjetas cuadradas estilo feed) */}
        {posts.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {posts.map((post, index) => (
              <motion.a
                key={post.id}
                href={post.link_detalles}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver publicación en Instagram: ${post.titulo}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group relative aspect-square rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer block"
              >
                <Image
                  src={post.imagen_url}
                  alt={post.titulo}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />

                {/* Badge discreto de Instagram en la esquina superior */}
                <div className="absolute top-3 right-3 z-20 w-8 h-8 rounded-xl bg-slate-950/60 backdrop-blur-md border border-white/15 text-white flex items-center justify-center shadow-sm">
                  <InstagramIcon className="w-4 h-4" />
                </div>

                {/* Overlay al pasar el cursor en escritorio */}
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 sm:p-5">
                  {post.fecha && (
                    <span className="text-[11px] font-bold uppercase tracking-wider text-pink-300 mb-1">
                      {formatShortDate(post.fecha)}
                    </span>
                  )}
                  <p className="text-white font-bold text-xs sm:text-sm line-clamp-2 leading-snug mb-2">
                    {post.titulo}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-white/90">
                    Ver en Instagram <ArrowUpRightIcon className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
