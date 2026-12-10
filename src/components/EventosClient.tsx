"use client"

import { useState, useMemo, useRef, useEffect } from 'react'
import Link from 'next/link'
import {
  CalendarIcon,
  MapPinIcon,
  ClockIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  SearchIcon,
  XIcon,
  ExternalLinkIcon,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

export interface EventoItem {
  id: number
  titulo: string
  descripcion: string
  fecha: string
  fecha_fin?: string | null
  imagen_url?: string | null
  link_detalles?: string | null
  link_mapa?: string | null
  ubicacion?: string | null
  orden?: number | null
}

const ITEMS_PER_PAGE = 6

export default function EventosClient({ eventos = [] }: { eventos: EventoItem[] }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedEvento, setSelectedEvento] = useState<EventoItem | null>(null)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedEvento(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const normalizeText = (text: string | null | undefined) => {
    if (!text) return ''
    return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  }

  const filteredEventos = useMemo(() => {
    if (!searchQuery.trim()) return eventos
    const query = normalizeText(searchQuery)
    return eventos.filter(
      (ev) =>
        normalizeText(ev.titulo).includes(query) ||
        normalizeText(ev.descripcion).includes(query) ||
        normalizeText(ev.ubicacion).includes(query)
    )
  }, [eventos, searchQuery])

  const totalPages = Math.ceil(filteredEventos.length / ITEMS_PER_PAGE) || 1
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, filteredEventos.length)
  const paginatedEventos = filteredEventos.slice(startIndex, endIndex)

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    setCurrentPage(1)
  }

  const clearSearch = () => {
    setSearchQuery('')
    setCurrentPage(1)
  }

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages && page !== safePage) {
      setCurrentPage(page)
      if (listRef.current) {
        const yOffset = -120
        const y = listRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset
        window.scrollTo({ top: y, behavior: 'smooth' })
      }
    }
  }

  const getPageNumbers = () => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }
    if (safePage <= 4) {
      return [1, 2, 3, 4, 5, '...', totalPages]
    }
    if (safePage >= totalPages - 3) {
      return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages]
    }
    return [1, '...', safePage - 1, safePage, safePage + 1, '...', totalPages]
  }

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    if (isNaN(d.getTime())) return dateStr
    return d.toLocaleDateString('es-VE', {
      timeZone: 'UTC',
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <main className="min-h-screen relative overflow-hidden bg-slate-50">
      {/* Background Mesh Gradient */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[0%] left-[20%] w-[50%] h-[50%] rounded-full bg-emerald-50/60 blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_30%,#000_70%,transparent_100%)] opacity-40" />
      </div>

      {/* Modal de detalles para eventos sin enlace externo */}
      <AnimatePresence>
        {selectedEvento && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEvento(null)}
            className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col"
            >
              {selectedEvento.imagen_url && (
                <div className="relative w-full h-64 bg-slate-900 shrink-0">
                  <Image
                    src={selectedEvento.imagen_url}
                    alt={selectedEvento.titulo}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 672px"
                    className="object-contain"
                  />
                </div>
              )}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 bg-blue-50 px-3 py-1 rounded-full text-xs sm:text-sm font-bold text-[#002b7f] border border-blue-100">
                    <ClockIcon className="w-4 h-4 shrink-0" />
                    {formatDate(selectedEvento.fecha)}
                    {selectedEvento.fecha_fin && (
                      <>
                        <span className="text-slate-400 mx-1">al</span>
                        {formatDate(selectedEvento.fecha_fin)}
                      </>
                    )}
                  </span>
                  <button
                    onClick={() => setSelectedEvento(null)}
                    aria-label="Cerrar detalles"
                    className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors shrink-0"
                  >
                    <XIcon className="w-5 h-5" />
                  </button>
                </div>

                <h2 className="text-2xl font-extrabold text-slate-900 leading-tight">
                  {selectedEvento.titulo}
                </h2>

                <p className="text-slate-600 font-medium leading-relaxed whitespace-pre-line">
                  {selectedEvento.descripcion}
                </p>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-600">
                    <MapPinIcon className="w-4 h-4 text-emerald-500 shrink-0" />
                    {selectedEvento.link_mapa ? (
                      <a
                        href={selectedEvento.link_mapa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#002b7f] hover:underline"
                      >
                        {selectedEvento.ubicacion || 'Sede Fedeindustria'}
                      </a>
                    ) : (
                      <span>{selectedEvento.ubicacion || 'Sede Fedeindustria'}</span>
                    )}
                  </div>
                  {selectedEvento.link_detalles && (
                    <a
                      href={selectedEvento.link_detalles}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#002b7f] text-white font-bold text-sm hover:bg-blue-900 transition-colors"
                    >
                      Ir al enlace oficial
                      <ExternalLinkIcon className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-5xl mx-auto px-6 pt-10 md:pt-14 pb-24 relative z-10 space-y-10">
        {/* Botón Volver al Inicio */}
        <div>
          <Link
            href="/"
            prefetch={false}
            className="inline-flex items-center gap-2 text-slate-500 hover:text-[#002b7f] font-bold transition-colors group"
          >
            <ArrowLeftIcon className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Volver al Inicio
          </Link>
        </div>

        {/* Cabecera */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6"
        >
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-bold text-emerald-700 shadow-sm">
              <CalendarIcon className="w-4 h-4" />
              Agenda Oficial
            </div>
            {eventos.length > 0 && (
              <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-600 text-sm font-semibold shadow-sm">
                {eventos.length} {eventos.length === 1 ? 'evento registrado' : 'eventos registrados'}
              </span>
            )}
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tighter text-[#002b7f]">
            Próximos Eventos
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
            Capacitación, networking y ruedas de negocios. No te pierdas las actividades de nuestra cúpula empresarial.
          </p>

          {/* Buscador de eventos */}
          {eventos.length > 0 && (
            <div className="max-w-md mx-auto pt-2">
              <div className="relative">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Buscar evento por título o lugar..."
                  className="w-full pl-11 pr-10 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#002b7f]/20 focus:border-[#002b7f] shadow-sm transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={clearSearch}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
                  >
                    <XIcon className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </motion.div>

        {/* Ancla para scroll de paginación */}
        <div ref={listRef} className="scroll-mt-32" />

        {/* Lista de Eventos */}
        {eventos.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-24 border border-slate-200 rounded-3xl bg-white shadow-sm"
          >
            <div className="rounded-full bg-slate-50 p-6 mb-4 border border-slate-100">
              <CalendarIcon className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-2xl font-bold text-[#002b7f]">No hay eventos programados</h3>
            <p className="text-slate-500 mt-2 font-medium">Mantente atento a nuestras próximas actualizaciones.</p>
          </motion.div>
        ) : filteredEventos.length === 0 ? (
          <div className="py-20 px-6 flex flex-col items-center justify-center border-2 border-slate-200 border-dashed rounded-3xl bg-white text-center">
            <SearchIcon className="w-12 h-12 text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-800 mb-1">No se encontraron eventos</h3>
            <p className="text-slate-500 text-sm max-w-md mb-6">
              No hay eventos que coincidan con &ldquo;{searchQuery}&rdquo;. Intenta con otros términos.
            </p>
            <button
              onClick={clearSearch}
              className="px-5 py-2.5 rounded-xl bg-[#002b7f] text-white font-bold text-sm hover:bg-blue-900 transition-colors shadow-sm"
            >
              Ver todos los eventos
            </button>
          </div>
        ) : (
          <div>
            <motion.div
              key={`eventos-page-${safePage}-${searchQuery}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="grid gap-8"
            >
              {paginatedEventos.map((evento, index) => (
                <motion.div
                  key={evento.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className="group relative bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-[#002b7f]/20 transition-all duration-500 flex flex-col md:flex-row"
                >
                  {/* Banda de color */}
                  <div className="absolute top-0 left-0 w-full h-1.5 md:w-1.5 md:h-full bg-gradient-to-b from-[#002b7f] to-emerald-500" />

                  {/* Imagen del Evento (Si existe) */}
                  {evento.imagen_url && (
                    <div className="md:w-2/5 h-56 md:h-auto min-h-[240px] relative overflow-hidden">
                      <div className="absolute inset-0 bg-[#002b7f]/10 group-hover:bg-transparent transition-colors z-10" />
                      <Image
                        src={evento.imagen_url}
                        alt={evento.titulo}
                        fill
                        sizes="(max-width: 768px) 100vw, 40vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    </div>
                  )}

                  {/* Contenido del Evento */}
                  <div className="p-8 md:p-10 flex flex-col justify-center flex-1">
                    <div className="flex flex-wrap items-center gap-4 text-sm font-bold text-[#002b7f] mb-4">
                      <span className="flex items-center gap-1.5 bg-blue-50 px-3 py-1 rounded-full text-[#002b7f] border border-blue-100">
                        <ClockIcon className="w-4 h-4 shrink-0" />
                        {formatDate(evento.fecha)}
                        {evento.fecha_fin && (
                          <>
                            <span className="text-slate-400 mx-1">al</span>
                            {formatDate(evento.fecha_fin)}
                          </>
                        )}
                      </span>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-4 group-hover:text-[#002b7f] transition-colors">
                      {evento.titulo}
                    </h3>

                    <p className="text-slate-500 font-medium leading-relaxed mb-6 line-clamp-3">
                      {evento.descripcion}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-500">
                        <MapPinIcon className="w-4 h-4 text-emerald-500 shrink-0" />
                        {evento.link_mapa ? (
                          <a
                            href={evento.link_mapa}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#002b7f] hover:underline transition-colors cursor-pointer"
                          >
                            {evento.ubicacion || 'Sede Fedeindustria'}
                          </a>
                        ) : (
                          <span>{evento.ubicacion || 'Sede Fedeindustria'}</span>
                        )}
                      </div>

                      {evento.link_detalles ? (
                        <a
                          href={evento.link_detalles}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#002b7f] font-bold flex items-center gap-2 group/btn"
                        >
                          Ver Detalles
                          <ArrowRightIcon className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedEvento(evento)}
                          className="text-[#002b7f] font-bold flex items-center gap-2 group/btn cursor-pointer"
                        >
                          Ver Detalles
                          <ArrowRightIcon className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Barra de Paginación */}
            {totalPages > 1 && (
              <div className="mt-14 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-slate-500 font-medium">
                  Mostrando <span className="font-bold text-slate-900">{startIndex + 1}</span> a{' '}
                  <span className="font-bold text-slate-900">{endIndex}</span> de{' '}
                  <span className="font-bold text-slate-900">{filteredEventos.length}</span>{' '}
                  {filteredEventos.length === 1 ? 'evento' : 'eventos'}
                  {searchQuery && (
                    <span className="text-slate-400"> (filtrados de {eventos.length})</span>
                  )}
                </p>

                <div className="flex items-center gap-2 flex-wrap justify-center">
                  <button
                    onClick={() => goToPage(safePage - 1)}
                    disabled={safePage === 1}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 hover:text-[#002b7f] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-slate-700 transition-all shadow-sm"
                  >
                    <ChevronLeftIcon className="w-4 h-4" /> Anterior
                  </button>

                  <div className="flex items-center gap-1.5 py-1">
                    {getPageNumbers().map((pageNum, idx) => {
                      if (pageNum === '...') {
                        return (
                          <span
                            key={`ellipsis-${idx}`}
                            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-slate-400 font-bold text-sm"
                          >
                            ...
                          </span>
                        )
                      }

                      const num = pageNum as number
                      const isActive = safePage === num

                      return (
                        <button
                          key={num}
                          onClick={() => goToPage(num)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl font-bold text-sm transition-all flex items-center justify-center ${
                            isActive
                              ? 'bg-[#002b7f] text-white shadow-md shadow-[#002b7f]/25 scale-105'
                              : 'bg-white text-slate-600 hover:text-[#002b7f] hover:bg-blue-50/60 border border-slate-200 shadow-sm'
                          }`}
                        >
                          {num}
                        </button>
                      )
                    })}
                  </div>

                  <button
                    onClick={() => goToPage(safePage + 1)}
                    disabled={safePage === totalPages}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 hover:text-[#002b7f] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-slate-700 transition-all shadow-sm"
                  >
                    Siguiente <ChevronRightIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  )
}
