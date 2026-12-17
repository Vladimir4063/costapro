import { useState } from 'react';
import { ArrowRight, Check, MessageSquare, Phone } from 'lucide-react';
import {
  CONTACT_INFO,
  EXPERIENCE_IMAGE,
  HERO_IMAGE,
  SECTORS,
  SPECIALTIES,
  SectorId,
  SpecialtyItem,
  TRACK_RECORD_METRICS,
  WHATSAPP_LINES,
} from './data/costapro';
import { SmartImage } from './components/SmartImage';
import { SpecialtyModal } from './components/SpecialtyModal';
import { WhatsAppChooserModal } from './components/WhatsAppChooserModal';

export default function App() {
  const [activeSpecialtyModal, setActiveSpecialtyModal] = useState<SpecialtyItem | null>(null);
  const [chooserMode, setChooserMode] = useState<'whatsapp' | 'call' | null>(null);
  const [expandedSectorId, setExpandedSectorId] = useState<SectorId | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F9FA] text-[#191C1D]">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 bg-[#FFFFFF] border-b border-[#C0C8CB]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between gap-4 md:gap-8">
          <a
            href="#inicio"
            className="flex items-baseline gap-1.5 md:gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#003441]"
          >
            <span className="font-display text-[22px] md:text-[24px] leading-[30px] font-medium tracking-[-0.2px] text-[#003441]">
              CostaPro
            </span>
            <span className="font-mono text-[12px] md:text-[13px] font-medium tracking-[0.5px] text-[#7B5800] uppercase">
              ELECTRO-GAS
            </span>
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-8"
          >
            <a
              href="#especialidades"
              className="text-[14px] font-semibold text-[#40484B] hover:text-[#003441] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Especialidades
            </a>
            <a
              href="#trayectoria"
              className="text-[14px] font-semibold text-[#40484B] hover:text-[#003441] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Trayectoria
            </a>
            <a
              href="#sectores"
              className="text-[14px] font-semibold text-[#40484B] hover:text-[#003441] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Sectores
            </a>
          </nav>

          {/* Mobile Primary CTA */}
          <button
            type="button"
            onClick={() => setChooserMode('call')}
            className="md:hidden inline-flex items-center justify-center gap-1.5 bg-[#003441] text-white px-4 py-2 rounded-sm text-[14px] font-semibold hover:bg-[#0F4C5C] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>24 hs</span>
          </button>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setChooserMode('whatsapp')}
              className="inline-flex items-center justify-center gap-2 bg-[#FFFFFF] text-[#003441] border border-[#C0C8CB] px-4 py-2 rounded-sm text-[14px] font-semibold hover:bg-[#F3F4F5] hover:border-[#003441] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={() => setChooserMode('call')}
              className="inline-flex items-center justify-center gap-2 bg-[#003441] text-white px-6 py-2 rounded-sm text-[14px] font-semibold hover:bg-[#0F4C5C] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Urgencias 24 hs</span>
            </button>
          </div>
        </div>
      </header>

      <main id="inicio" className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-[#2E3132] overflow-hidden">
          <div className="relative min-h-[520px] md:min-h-[620px] flex items-end">
            <div className="absolute inset-0">
              <SmartImage
                src={HERO_IMAGE.url}
                alt={HERO_IMAGE.alt}
                fallbackLabel="CostaPro · Residencia en Pinamar"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1417]/90 via-[#0D1417]/55 via-45% to-transparent" />
            <div className="hidden md:block absolute inset-0 bg-gradient-to-tr from-[#0D1417]/80 via-[#0D1417]/30 via-45% to-transparent" />

            <div className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-6 py-8 md:py-12">
              <div className="max-w-2xl flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-3 md:gap-4">
                  <span
                    role="status"
                    className="inline-flex items-center bg-[#FDC34D] text-[#715000] px-2.5 md:px-4 py-1 rounded-sm font-mono text-[12px] md:text-[13px] font-medium tracking-[0.5px] shadow-sm"
                  >
                    <span className="md:hidden">GUARDIA 24 HS · MATRICULADOS</span>
                    <span className="hidden md:inline">GUARDIA 24 HS · PINAMAR</span>
                  </span>
                  <span className="hidden md:inline font-mono text-[13px] font-medium tracking-[0.5px] text-white tabular-nums [text-shadow:0_1px_4px_rgba(0,0,0,0.85)]">
                    {CONTACT_INFO.licensesLine}
                  </span>
                </div>

                <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.5px] md:text-[56px] md:leading-[62px] md:tracking-[-1.1px] font-semibold text-white text-balance [text-shadow:0_2px_14px_rgba(0,0,0,0.75),0_1px_3px_rgba(0,0,0,0.9)]">
                  Construcción y servicios matriculados en la costa.
                </h1>

                <p className="text-[15px] leading-[22px] md:text-[18px] md:leading-[28px] text-[#F9F9FA] max-w-prose [text-shadow:0_1px_8px_rgba(0,0,0,0.85),0_1px_2px_rgba(0,0,0,0.9)]">
                  <span className="md:hidden">
                    +25 años construyendo en Pinamar, ahora con matrícula en electricidad y plomería.
                  </span>
                  <span className="hidden md:inline">
                    +25 años construyendo en Pinamar, ahora con matrícula habilitante en electricidad y plomería.
                  </span>
                </p>

                <div className="grid grid-cols-1 md:flex md:flex-wrap items-center gap-2 md:gap-4 pt-1 md:pt-2">
                  <button
                    type="button"
                    onClick={() => setChooserMode('call')}
                    className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-[#003441] text-white px-6 py-4 rounded-sm text-[14px] font-semibold hover:bg-[#0F4C5C] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Llamar urgencias 24 hs</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setChooserMode('whatsapp')}
                    className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-[#FFFFFF] text-[#003441] px-6 py-4 rounded-sm text-[14px] font-semibold hover:bg-[#F3F4F5] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>Escribir por WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Especialidades Section */}
        <section
          id="especialidades"
          aria-labelledby="especialidades-heading"
          className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 md:pb-6 border-b border-[#C0C8CB] mb-6 md:mb-8">
            <div>
              <span className="font-mono text-[13px] font-medium tracking-[0.5px] text-[#7B5800] uppercase">
                ESPECIALIDADES
              </span>
              <h2
                id="especialidades-heading"
                className="font-headline text-[28px] leading-[34px] tracking-[-0.4px] md:text-[40px] md:leading-[46px] md:tracking-[-0.6px] font-medium text-[#191C1D] mt-1"
              >
                <span className="md:hidden">Tres áreas, un equipo</span>
                <span className="hidden md:inline">Tres áreas, un mismo equipo</span>
              </h2>
            </div>
            <span className="hidden md:inline font-mono text-[13px] font-medium tracking-[0.5px] text-[#40484B] tabular-nums">
              OBRA · AEA · COPA
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {SPECIALTIES.map((specialty) => (
              <article
                key={specialty.id}
                className="bg-[#FFFFFF] border border-[#C0C8CB] rounded-none flex flex-col h-full group"
              >
                <div className="w-full h-56 md:h-64 overflow-hidden bg-[#EDEEEF]">
                  <SmartImage
                    src={specialty.imageUrl}
                    alt={specialty.imageAlt}
                    fallbackLabel={specialty.title}
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="p-4 md:p-6 pb-1 md:pb-2 flex items-baseline justify-between gap-3">
                  <h3 className="font-headline text-[22px] md:text-[24px] leading-[30px] tracking-[-0.2px] font-medium text-[#191C1D]">
                    {specialty.title}
                  </h3>
                  <span className="font-mono text-[13px] font-medium tracking-[0.5px] text-[#7B5800] tabular-nums shrink-0">
                    {specialty.badgeText}
                  </span>
                </div>

                <div className="px-4 md:px-6 pb-4 md:pb-5 flex-1">
                  <p className="text-[15px] leading-[22px] text-[#40484B]">
                    <span className="md:hidden">{specialty.mobileDescription}</span>
                    <span className="hidden md:inline">{specialty.shortDescription}</span>
                  </p>
                </div>

                <div className="px-4 md:px-6 py-3.5 border-t border-[#E7E8E9] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveSpecialtyModal(specialty)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#003441] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003441] cursor-pointer whitespace-nowrap"
                  >
                    <span>Ver alcance técnico</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <a
                    href={specialty.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#003441] text-white px-3 py-1.5 rounded-sm font-mono text-[12px] font-medium tracking-[0.4px] hover:bg-[#0F4C5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003441] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Trayectoria & Matrícula Strip */}
        <section
          id="trayectoria"
          aria-labelledby="trayectoria-heading"
          className="bg-[#F3F4F5] border-y border-[#C0C8CB]"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
            <div className="md:col-span-5">
              <div className="w-full h-72 md:h-[480px] overflow-hidden border border-[#C0C8CB] bg-[#EDEEEF]">
                <SmartImage
                  src={EXPERIENCE_IMAGE.url}
                  alt={EXPERIENCE_IMAGE.alt}
                  fallbackLabel="Oficio constructor y matrícula"
                />
              </div>
            </div>

            <div className="md:col-span-7 flex flex-col gap-6 md:gap-8">
              <div className="flex flex-col gap-1.5 md:gap-2">
                <span className="font-mono text-[13px] font-medium tracking-[0.5px] text-[#7B5800] uppercase">
                  <span className="md:hidden">TRAYECTORIA</span>
                  <span className="hidden md:inline">TRAYECTORIA EN LA COSTA</span>
                </span>
                <h2
                  id="trayectoria-heading"
                  className="font-headline text-[28px] leading-[34px] tracking-[-0.4px] md:text-[40px] md:leading-[46px] md:tracking-[-0.6px] font-medium text-[#191C1D] text-balance"
                >
                  <span className="md:hidden">Oficio constructor y matrícula</span>
                  <span className="hidden md:inline">
                    Oficio constructor y nueva matrícula habilitante
                  </span>
                </h2>
                <p className="text-[15px] leading-[22px] md:text-[18px] md:leading-[28px] text-[#40484B] max-w-prose mt-1">
                  <span className="md:hidden">
                    Más de 25 años construyendo en la costa, ahora con matrículas oficiales para obra e instalaciones.
                  </span>
                  <span className="hidden md:inline">
                    Empezamos construyendo y reformando casas en Pinamar hace más de 25 años; hoy sumamos matrículas oficiales para resolver obra e instalaciones en un solo equipo.
                  </span>
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 md:gap-6 pt-4 md:pt-6 border-t border-[#C0C8CB]">
                {TRACK_RECORD_METRICS.map((metric) => (
                  <div key={metric.value} className="flex flex-col gap-0.5 md:gap-1">
                    <span className="font-display text-[24px] leading-[30px] md:text-[40px] md:leading-[46px] font-medium tracking-[-0.6px] text-[#003441] tabular-nums">
                      {metric.value}
                    </span>
                    <span className="text-[12px] leading-[16px] tracking-[0.4px] font-medium text-[#40484B]">
                      <span className="md:hidden">{metric.mobileLabel}</span>
                      <span className="hidden md:inline">{metric.desktopLabel}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Sectores Section */}
        <section
          id="sectores"
          aria-labelledby="sectores-heading"
          className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 md:pb-6 border-b border-[#C0C8CB] mb-6 md:mb-8">
            <div>
              <span className="font-mono text-[13px] font-medium tracking-[0.5px] text-[#7B5800] uppercase">
                ALCANCE
              </span>
              <h2
                id="sectores-heading"
                className="font-headline text-[28px] leading-[34px] tracking-[-0.4px] md:text-[40px] md:leading-[46px] md:tracking-[-0.6px] font-medium text-[#191C1D] mt-1"
              >
                Dónde trabajamos
              </h2>
            </div>
            <span className="hidden md:inline font-mono text-[13px] font-medium tracking-[0.5px] text-[#40484B]">
              {CONTACT_INFO.regionLine}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-stretch">
            {SECTORS.map((sector) => {
              const isExpanded = expandedSectorId === sector.id;
              const recommended = SPECIALTIES.find(
                (s) => s.id === sector.recommendedSpecialty,
              );
              const whatsappUrl = recommended
                ? `https://wa.me/${recommended.whatsappNumber}?text=${encodeURIComponent(
                    `Hola CostaPro, te escribo por ${sector.title} (${recommended.title}).`,
                  )}`
                : WHATSAPP_LINES.obraElectricidad.whatsappHref;

              return (
                <article
                  key={sector.id}
                  className="bg-[#FFFFFF] border border-[#C0C8CB] rounded-none flex flex-col h-full"
                >
                  <div className="w-full h-48 md:h-60 overflow-hidden bg-[#EDEEEF]">
                    <SmartImage
                      src={sector.imageUrl}
                      alt={sector.imageAlt}
                      fallbackLabel={sector.title}
                    />
                  </div>
                  <div className="p-4 md:p-6 flex flex-col gap-1.5 flex-1">
                    <h3 className="text-[16px] md:text-[20px] leading-[24px] md:leading-[28px] font-semibold md:font-medium text-[#191C1D]">
                      {sector.title}
                    </h3>
                    <p className="text-[15px] leading-[22px] text-[#40484B]">
                      <span className="md:hidden">{sector.mobileDescription}</span>
                      <span className="hidden md:inline">{sector.shortDescription}</span>
                    </p>

                    {isExpanded && (
                      <ul className="mt-3 pt-3 border-t border-[#E7E8E9] flex flex-col gap-2">
                        {sector.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-[13px] leading-[18px] text-[#40484B]"
                          >
                            <Check
                              className="w-3.5 h-3.5 text-[#003441] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="px-4 md:px-6 py-3 border-t border-[#E7E8E9] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedSectorId((prev) =>
                          prev === sector.id ? null : sector.id,
                        )
                      }
                      className="text-[13px] font-semibold text-[#40484B] hover:text-[#003441] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003441] cursor-pointer whitespace-nowrap"
                    >
                      {isExpanded ? 'Ocultar detalle' : 'Cómo trabajamos'}
                    </button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[12px] font-medium uppercase tracking-[0.4px] text-[#003441] hover:text-[#7B5800] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003441] whitespace-nowrap"
                    >
                      <span>WhatsApp</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Direct Contact Band */}
        <section id="contacto" className="bg-[#003441] text-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[13px] font-medium tracking-[0.5px] text-[#87BBCE] uppercase">
                ATENCIÓN DIRECTA EN PINAMAR
              </span>
              <h2 className="font-headline text-[24px] leading-[30px] md:text-[32px] md:leading-[38px] tracking-[-0.3px] font-medium text-white">
                ¿Tenés una urgencia o necesitás presupuesto?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 shrink-0">
              <a
                href={`https://wa.me/${WHATSAPP_LINES.obraElectricidad.whatsappNumber}?text=${encodeURIComponent(
                  'Hola CostaPro, te escribo por Obra / Reformas / Electricidad.',
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#FDC34D] text-[#715000] px-5 py-3.5 md:py-4 rounded-sm text-[14px] font-semibold hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  Obra y Elec. · {WHATSAPP_LINES.obraElectricidad.phoneDisplay}
                </span>
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_LINES.gasPlomeria.whatsappNumber}?text=${encodeURIComponent(
                  'Hola CostaPro, te escribo por Plomería y Gas.',
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#0F4C5C] text-white border border-[#87BBCE] px-5 py-3.5 md:py-4 rounded-sm text-[14px] font-semibold hover:bg-[#FFFFFF] hover:text-[#003441] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  Gas y Plom. · {WHATSAPP_LINES.gasPlomeria.phoneDisplay}
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="bg-[#003441] text-white border-t border-[#0F4C5C] md:border-t md:border-[#C0C8CB] md:bg-[#FFFFFF] md:text-[#191C1D]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-6">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-[16px] leading-[24px] font-semibold text-white md:text-[#003441]">
              CostaPro
            </span>
            <span className="text-[15px] text-[#87BBCE] md:text-[#40484B]">
              Servicios electro-gas
            </span>
          </div>
          <span className="font-mono text-[13px] font-medium tracking-[0.5px] text-[#87BBCE] md:text-[#40484B] tabular-nums">
            <span className="md:hidden">
              {CONTACT_INFO.licensesLine} · {WHATSAPP_LINES.obraElectricidad.phoneDisplay}
            </span>
            <span className="hidden md:inline">{CONTACT_INFO.footerLine}</span>
          </span>
        </div>
      </footer>

      <SpecialtyModal
        specialty={activeSpecialtyModal}
        onClose={() => setActiveSpecialtyModal(null)}
      />

      <WhatsAppChooserModal
        isOpen={chooserMode !== null}
        mode={chooserMode ?? 'whatsapp'}
        onClose={() => setChooserMode(null)}
      />
    </div>
  );
}
