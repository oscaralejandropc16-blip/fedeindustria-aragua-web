"use client"

import { useId } from "react"
import { cn } from "@/lib/utils"

interface BrandLogoProps {
  src: string
  alt?: string
  className?: string
  imgClassName?: string
  festive?: boolean
}

/**
 * Logo institucional con edición navideña (gorrito de Navidad y muérdago)
 * posicionado proporcionalmente sobre el emblema circular izquierdo.
 */
export default function BrandLogo({
  src,
  alt = "Fedeindustria Aragua",
  className,
  imgClassName,
  festive = true,
}: BrandLogoProps) {
  const uid = useId().replace(/:/g, "")
  const hatGradId = `santa-hat-${uid}`
  const foldGradId = `santa-fold-${uid}`
  const furGradId = `santa-fur-${uid}`
  const pomGradId = `santa-pom-${uid}`

  return (
    <span className={cn("relative inline-block select-none", className)}>
      <img
        src={src}
        alt={alt}
        className={cn("block", imgClassName)}
      />

      {festive && (
        <span
          aria-hidden="true"
          title="¡Felices Fiestas!"
          className="pointer-events-none absolute -top-[20%] left-[0.5%] w-[25%] z-20 origin-bottom-left transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transition-none"
        >
          <svg
            viewBox="0 0 140 105"
            className="w-full h-auto overflow-visible drop-shadow-[0_3px_5px_rgba(15,23,42,0.22)]"
            fill="none"
          >
            <defs>
              <linearGradient id={hatGradId} x1="28" y1="14" x2="108" y2="62" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="55%" stopColor="#dc2626" />
                <stop offset="100%" stopColor="#991b1b" />
              </linearGradient>

              <linearGradient id={foldGradId} x1="88" y1="30" x2="116" y2="50" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#7f1d1d" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#991b1b" stopOpacity="0.1" />
              </linearGradient>

              <linearGradient id={furGradId} x1="55" y1="53" x2="55" y2="77" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="70%" stopColor="#f8fafc" />
                <stop offset="100%" stopColor="#e2e8f0" />
              </linearGradient>

              <radialGradient id={pomGradId} cx="42%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="68%" stopColor="#f8fafc" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </radialGradient>
            </defs>

            {/* Sombra suave de contacto sobre el emblema */}
            <ellipse cx="56" cy="73" rx="37" ry="5.5" fill="#0f172a" fillOpacity="0.14" />

            {/* Destellos dorados navideños */}
            <path
              d="M 29 14 L 30.8 19.2 L 36 21 L 30.8 22.8 L 29 28 L 27.2 22.8 L 22 21 L 27.2 19.2 Z"
              fill="#f59e0b"
              className="animate-pulse motion-reduce:animate-none"
            />
            <path
              d="M 116 11 L 117.3 14.7 L 121 16 L 117.3 17.3 L 116 21 L 114.7 17.3 L 111 16 L 114.7 14.7 Z"
              fill="#fbbf24"
              className="animate-pulse motion-reduce:animate-none"
            />

            {/* Cuerpo de terciopelo rojo del gorro */}
            <path
              d="M 21 63 C 25 37, 43 13, 71 11 C 95 9, 113 22, 123 44 C 115 47, 106 46, 100 39 C 95 34, 91 34, 88 37 C 90 45, 92 54, 92 62 Z"
              fill={`url(#${hatGradId})`}
            />

            {/* Sombra del pliegue donde cae la punta */}
            <path
              d="M 88 37 C 93 33, 98 35, 103 40 C 108 45, 115 47, 121 44 C 115 42, 108 38, 102 32 C 97 27, 90 28, 86 35 Z"
              fill={`url(#${foldGradId})`}
            />

            {/* Brillo suave en la curva superior */}
            <path
              d="M 33 49 C 40 29, 55 18, 72 16 C 83 15, 93 17, 101 22"
              stroke="#fca5a5"
              strokeOpacity="0.45"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Pompón esponjoso blanco */}
            <path
              d="M 122 36 C 126 34, 131 36, 131 40 C 135 42, 136 47, 133 50 C 134 55, 130 58, 126 57 C 124 60, 119 60, 117 57 C 113 58, 109 54, 111 50 C 109 46, 110 41, 114 40 C 115 36, 119 34, 122 36 Z"
              fill={`url(#${pomGradId})`}
              stroke="#cbd5e1"
              strokeWidth="1.2"
            />

            {/* Borde esponjoso de peluche blanco */}
            <path
              d="M 17 68 C 14 63, 18 57, 25 58 C 29 54, 37 54, 42 56 C 48 53, 57 53, 63 55 C 70 53, 78 54, 83 57 C 90 56, 97 60, 95 67 C 96 73, 89 76, 82 74 C 76 77, 67 77, 61 74 C 54 77, 45 77, 39 74 C 32 76, 24 75, 21 72 C 16 72, 15 70, 17 68 Z"
              fill={`url(#${furGradId})`}
              stroke="#cbd5e1"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />

            {/* Detalle de volumen inferior en el peluche */}
            <path
              d="M 23 70 C 31 73, 44 73, 55 71 C 67 74, 80 73, 90 69"
              stroke="#cbd5e1"
              strokeOpacity="0.65"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Muérdago navideño (hojas de acebo y frutos rojos) */}
            <g>
              <path
                d="M 88 64 C 92 58, 99 57, 104 59 C 101 63, 99 66, 94 67 Z"
                fill="#15803d"
                stroke="#14532d"
                strokeWidth="0.7"
              />
              <path
                d="M 89 65 C 95 66, 100 70, 101 75 C 96 74, 92 71, 89 67 Z"
                fill="#16a34a"
                stroke="#14532d"
                strokeWidth="0.7"
              />
              <circle cx="86.5" cy="65.5" r="2.4" fill="#dc2626" stroke="#991b1b" strokeWidth="0.6" />
              <circle cx="90.5" cy="63.5" r="2.3" fill="#ef4444" stroke="#991b1b" strokeWidth="0.6" />
              <circle cx="89.5" cy="67.5" r="2.2" fill="#dc2626" stroke="#991b1b" strokeWidth="0.6" />
              <circle cx="85.8" cy="64.7" r="0.65" fill="#fecaca" />
              <circle cx="89.8" cy="62.7" r="0.65" fill="#fecaca" />
            </g>
          </svg>
        </span>
      )}
    </span>
  )
}
