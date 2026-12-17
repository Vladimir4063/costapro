import { useEffect } from 'react';
import { Check, Clock, MessageSquare, Phone, ShieldCheck, X } from 'lucide-react';
import { SpecialtyItem } from '../data/costapro';
import { SmartImage } from './SmartImage';

interface SpecialtyModalProps {
  specialty: SpecialtyItem | null;
  onClose: () => void;
}

export function SpecialtyModal({ specialty, onClose }: SpecialtyModalProps) {
  useEffect(() => {
    if (!specialty) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [specialty, onClose]);

  if (!specialty) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="specialty-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#191C1D]/70 p-4 md:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FFFFFF] border border-[#C0C8CB] text-[#191C1D] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 sm:h-60 bg-[#EDEEEF] shrink-0 overflow-hidden">
          <SmartImage
            src={specialty.imageUrl}
            alt={specialty.imageAlt}
            fallbackLabel={specialty.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#191C1D]/85 via-[#191C1D]/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle de especialidad"
            className="absolute top-4 right-4 inline-flex items-center justify-center w-11 h-11 bg-[#FFFFFF] text-[#191C1D] border border-[#C0C8CB] rounded-sm hover:bg-[#F3F4F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003441] transition-colors duration-150 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <span className="font-mono text-xs tracking-wider uppercase text-[#FDC34D] block mb-1">
                {specialty.standardCode} · {specialty.badgeText}
              </span>
              <h3
                id="specialty-modal-title"
                className="font-headline text-2xl sm:text-3xl font-medium text-white"
              >
                {specialty.title}
              </h3>
            </div>
          </div>
        </div>

        <div className="p-6 flex flex-col gap-6">
          <p className="text-[15px] leading-[22px] text-[#40484B]">
            {specialty.shortDescription}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F3F4F5] border border-[#C0C8CB] p-4">
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#003441] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#7B5800] block">
                  Tiempo de respuesta
                </span>
                <span className="text-sm font-medium text-[#191C1D]">
                  {specialty.responseTime}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-[#003441] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#7B5800] block">
                  Respaldo técnico
                </span>
                <span className="text-sm font-medium text-[#191C1D]">
                  {specialty.warranty}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#7B5800] mb-3">
                Alcance de trabajos
              </h4>
              <ul className="flex flex-col gap-2.5">
                {specialty.scopeItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#40484B]">
                    <Check className="w-4 h-4 text-[#003441] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#7B5800] mb-3">
                Urgencias frecuentes
              </h4>
              <ul className="flex flex-col gap-2.5">
                {specialty.commonUrgencies.map((urgency) => (
                  <li
                    key={urgency}
                    className="text-sm text-[#40484B] pb-2.5 border-b border-[#E7E8E9] last:border-b-0 last:pb-0"
                  >
                    {urgency}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-[#C0C8CB] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <a
              href={specialty.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#003441] text-white px-6 py-3 rounded-sm text-sm font-semibold hover:bg-[#0F4C5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003441] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>Escribir por WhatsApp</span>
            </a>

            <a
              href={specialty.phoneHref}
              className="inline-flex items-center justify-center gap-2 bg-[#FFFFFF] text-[#003441] border border-[#C0C8CB] px-6 py-3 rounded-sm text-sm font-semibold hover:bg-[#F3F4F5] hover:border-[#003441] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003441] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">Llamar {specialty.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
