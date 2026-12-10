"use client"

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRightIcon, ArrowRightIcon, SparklesIcon, CalendarIcon, MapPinIcon } from 'lucide-react'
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
    <section className="py-24 sm:py-28 bg-white relative overflow-hidden border-t border-slate-100">
      {/* Fondo arquitectónico sutil acorde al portal */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_40%,#000_65%,transparent_100%)] opacity-70" />
        <div className="absolute -top-24 right-0 w-[420px] h-[420px] bg-blue-500/5 rounded-full blur-[120px]" />
        <div className="absolute -bottom-24 left-0 w-[420px] h-[420px] bg-cyan-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Columna Izquierda (5 cols): Tarjeta Insignia del Perfil Oficial */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <div className="relative rounded-[2rem] bg-[#020817] text-white p-8 sm:p-10 shadow-2xl shadow-slate-900/15 border border-slate-800/80 overflow-hidden">
              {/* Aurora sutil de marca */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br from-blue-600/25 via-cyan-500/15 to-transparent blur-3xl rounded-full pointer-events-none" />
              <div className="absolute -bottom-24 -left-16 w-56 h-56 bg-gradient-to-tr from-[#002b7f]/40 to-transparent blur-3xl rounded-full pointer-events-none" />

              <div className="relative z-10 space-y-7">
                {/* Identidad tipo perfil social */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl p-[2.5px] bg-gradient-to-tr from-amber-400 via-rose-500 to-indigo-500 shadow-lg shrink-0">
                    <div className="w-full h-full bg-white rounded-[13.5px] p-2 flex items-center justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/icon.png"
                        alt="Fedeindustria Aragua"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-cyan-300 text-[11px] font-bold uppercase tracking-widest mb-1.5">
                      <SparklesIcon className="w-3 h-3" />
                      Comunidad Oficial
                    </div>
                    <p className="text-lg font-extrabold text-white tracking-tight truncate">
                      @fedeindustriaragua
                    </p>
                    <p className="text-xs font-medium text-slate-400 flex items-center gap-1">
                      <MapPinIcon className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      Maracay, Estado Aragua
                    </p>
                  </div>
                </div>

                {/* Titular editorial */}
                <div className="space-y-3">
                  <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-[1.12] text-white">
                    Síguenos en{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-300 to-white">
                      Instagram
                    </span>
                  </h2>
                  <p className="text-slate-300/90 text-base leading-relaxed font-normal">
                    Explora nuestra actividad diaria: congresos, jornadas de formación, ruedas de negocios y alianzas que impulsan el motor productivo regional.
                  </p>
                </div>

                {/* Pilares visuales discretos */}
                <div className="grid grid-cols-3 gap-2.5 pt-1">
                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 px-3 py-3 text-center">
                    <div className="text-xs font-extrabold text-white">Eventos</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Cobertura</div>
                  </div>
                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 px-3 py-3 text-center">
                    <div className="text-xs font-extrabold text-white">Formación</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Talleres & IA</div>
                  </div>
                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 px-3 py-3 text-center">
                    <div className="text-xs font-extrabold text-white">Gremio</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Alianzas</div>
                  </div>
                </div>

                {/* Acciones Sociales */}
                <div className="space-y-3 pt-1">
                  <a
                    href="https://www.instagram.com/fedeindustriaragua/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] px-6 py-3.5 rounded-2xl bg-white hover:bg-blue-50 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2.5 shadow-xl shadow-black/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                  >
                    <InstagramIcon className="w-4 h-4 text-rose-600" />
                    <span>Seguir a @fedeindustriaragua</span>
                    <ArrowUpRightIcon className="w-4 h-4 text-slate-500" />
                  </a>

                  <div className="flex items-center gap-3">
                    <a
                      href="https://www.tiktok.com/@fedeindustriaragua"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Seguir a Fedeindustria Aragua en TikTok"
                      className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-200 hover:text-white font-bold text-xs inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <TikTokIcon className="w-3.5 h-3.5" />
                      <span>TikTok</span>
                    </a>

                    <Link
                      href="/eventos"
                      prefetch={false}
                      className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-cyan-300 hover:text-cyan-200 font-bold text-xs inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>Ver Agenda</span>
                      <ArrowRightIcon className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Columna Derecha (7 cols): Cuadrícula 2x2 tipo Feed de Instagram sin recortes */}
          <div className="lg:col-span-7">
            {posts.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                {posts.map((post, index) => (
                  <motion.a
                    key={post.id}
                    href={post.link_detalles}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir publicación en Instagram: ${post.titulo}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="group bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[#002b7f]/25 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col cursor-pointer"
                  >
                    {/* Marco de imagen sin recortes (fondo difuminado adaptativo + flyer completo) */}
                    <div className="relative aspect-square w-full overflow-hidden bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.imagen_url}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover blur-2xl scale-125 opacity-80 pointer-events-none"
                      />
                      <div className="relative z-10 w-full h-full p-2.5">
                        <div className="relative w-full h-full rounded-2xl overflow-hidden">
                          <Image
                            src={post.imagen_url}
                            alt={post.titulo}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 350px"
                            className="object-contain group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                          />
                        </div>
                      </div>

                      {/* Insignia sutil de Instagram */}
                      <div className="absolute top-4 right-4 z-20 w-8 h-8 rounded-xl bg-slate-950/65 backdrop-blur-md border border-white/20 text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                        <InstagramIcon className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Pie editorial limpio (nunca tapa el flyer) */}
                    <div className="p-4 sm:p-5 bg-white border-t border-slate-100 flex flex-col gap-2 flex-1">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        {post.fecha ? (
                          <span className="inline-flex items-center gap-1.5 font-bold text-[#002b7f] bg-blue-50 px-2.5 py-1 rounded-full">
                            <CalendarIcon className="w-3 h-3" />
                            {formatShortDate(post.fecha)}
                          </span>
                        ) : (
                          <span />
                        )}
                        <span className="inline-flex items-center gap-1 font-bold text-slate-400 group-hover:text-[#002b7f] transition-colors">
                          Ver post <ArrowUpRightIcon className="w-3.5 h-3.5" />
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-800 group-hover:text-[#002b7f] transition-colors line-clamp-2 leading-snug">
                        {post.titulo}
                      </h3>
                    </div>
                  </motion.a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
