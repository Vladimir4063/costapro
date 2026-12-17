import { useEffect } from 'react';
import { ArrowUpRight, MessageSquare, Phone, X } from 'lucide-react';
import { SPECIALTIES } from '../data/costapro';

interface WhatsAppChooserModalProps {
  isOpen: boolean;
  mode: 'whatsapp' | 'call';
  onClose: () => void;
}

export function WhatsAppChooserModal({
  isOpen,
  mode,
  onClose,
}: WhatsAppChooserModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isWhatsApp = mode === 'whatsapp';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-chooser-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#191C1D]/70 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#FFFFFF] border border-[#C0C8CB] text-[#191C1D] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 sm:p-6 border-b border-[#C0C8CB] flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#7B5800] block mb-1">
              {isWhatsApp ? 'WHATSAPP DIRECTO POR RUBRO' : 'URGENCIAS 24 HS POR RUBRO'}
            </span>
            <h3
              id="contact-chooser-title"
              className="font-headline text-2xl font-medium text-[#191C1D]"
            >
              {isWhatsApp
                ? '¿Sobre qué área querés escribir?'
                : '¿Con qué área querés comunicarte?'}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar selector de contacto"
            className="inline-flex items-center justify-center w-10 h-10 bg-[#F3F4F5] text-[#191C1D] border border-[#C0C8CB] rounded-sm hover:bg-[#E7E8E9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003441] transition-colors duration-150 shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-6 flex flex-col gap-3">
          {SPECIALTIES.map((specialty) => (
            <a
              key={specialty.id}
              href={isWhatsApp ? specialty.whatsappHref : specialty.phoneHref}
              target={isWhatsApp ? '_blank' : undefined}
              rel={isWhatsApp ? 'noopener noreferrer' : undefined}
              onClick={onClose}
              className="flex items-center justify-between gap-4 p-4 bg-[#F9F9FA] border border-[#C0C8CB] hover:border-[#003441] hover:bg-[#F3F4F5] transition-colors duration-150 group"
            >
              <div className="min-w-0">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-headline text-lg font-medium text-[#191C1D]">
                    {specialty.title}
                  </span>
                  <span className="font-mono text-xs text-[#7B5800] tabular-nums">
                    {specialty.badgeText}
                  </span>
                </div>
                <span className="font-mono text-xs text-[#40484B] tabular-nums">
                  +54 9 {specialty.phoneDisplay}
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 bg-[#003441] text-white px-3.5 py-2 rounded-sm text-xs font-semibold group-hover:bg-[#0F4C5C] shrink-0 whitespace-nowrap">
                {isWhatsApp ? (
                  <>
                    <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Llamar</span>
                  </>
                )}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
