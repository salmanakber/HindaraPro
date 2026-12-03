import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, MessageSquare, Sparkles, X } from 'lucide-react';
import type { ConceptShowcase, SaaSVenture } from '../data/portfolio';
import { VenturePreview } from './VenturePreview';

interface VentureModalProps {
  venture: SaaSVenture | null;
  onClose: () => void;
  onAskAi: (venture: SaaSVenture) => void;
}

export function VentureModal({ venture, onClose, onAskAi }: VentureModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [venture?.id]);

  useEffect(() => {
    if (!venture) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [venture, onClose]);

  if (!venture) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="venture-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#160D35]/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-[#E5E0F3] bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#ECE8F6] pb-4">
          <div className="flex items-start gap-3.5">
            {venture.logoPath && (
              <img
                src={venture.logoPath}
                alt={venture.logoAlt ?? `${venture.name} logo`}
                className="mt-0.5 h-12 w-12 shrink-0 rounded-2xl border border-[#E5E0F3] bg-white object-contain p-1.5 shadow-xs"
              />
            )}
            <div>
              <p className="font-mono text-xs text-[#5B5572]">
                <span>{venture.index}</span>
                <span aria-hidden="true" className="mx-2 text-[#C8C0E0]">
                  ·
                </span>
                <span className="font-semibold text-[#6E46F4]">{venture.categoryLabel}</span>
                <span aria-hidden="true" className="mx-2 text-[#C8C0E0]">
                  ·
                </span>
                <span>{venture.platforms}</span>
              </p>
              <h3
                id="venture-modal-title"
                className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#16122B]"
              >
                {venture.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#5B5572]">{venture.tagline}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${venture.name} architecture details`}
            className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-full border border-[#DFDAEE] bg-[#F7F5FC] text-[#5B5572] transition-colors hover:bg-[#EFEBFD] hover:text-[#16122B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E46F4]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!imgFailed && (
          <div className="mt-5 overflow-hidden rounded-[18px] border-[2px] border-[#9676FA]/40 bg-[#F4F0FD] p-2">
            <img
              src={venture.imagePath}
              alt={venture.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={`max-h-[260px] w-full rounded-xl ${
                venture.id === 'tidyflow' || venture.id === 'slotwise'
                  ? 'bg-white object-contain p-2'
                  : 'aspect-[16/10] object-cover'
              }`}
            />
          </div>
        )}

        <p className="mt-5 text-[15px] leading-relaxed text-[#433D5B]">{venture.summary}</p>

        <div className="mt-5">
          <VenturePreview variant={venture.previewVariant} />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <h4 className="font-display text-sm font-bold text-[#16122B]">
              Core Product Capabilities
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#433D5B]">
              {venture.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#6E46F4]"
                    aria-hidden="true"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E5E0F3] bg-[#F7F5FC] p-4">
            <h4 className="font-display text-sm font-bold text-[#16122B]">
              Engineering Highlights
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-[#433D5B]">
              {venture.architectureHighlights.map((item) => (
                <li
                  key={item}
                  className="border-b border-[#E5E0F3] pb-2 last:border-b-0 last:pb-0"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-[#5B5572]">
              Target users: <span className="font-semibold text-[#16122B]">{venture.audience}</span>
            </p>
          </div>
        </div>

        {venture.legalInfo && (
          <div className="mt-6 rounded-2xl border border-[#E5E0F3] bg-[#FAF9FE] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8E3F5] pb-2.5">
              <h4 className="font-display text-sm font-bold text-[#16122B]">
                Product Legal &amp; Data Governance
              </h4>
              <span className="font-mono text-[11px] font-semibold text-[#6E46F4]">
                {venture.legalInfo.entity}
              </span>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[#5B5572]">
              {venture.legalInfo.notes}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="font-medium text-[#16122B]">{venture.legalInfo.copyright}</span>
              <div className="flex flex-wrap items-center gap-3 font-semibold text-[#6E46F4]">
                {venture.legalInfo.privacyUrl && (
                  <a
                    href={venture.legalInfo.privacyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    Privacy Policy ↗
                  </a>
                )}
                {venture.legalInfo.termsUrl && (
                  <a
                    href={venture.legalInfo.termsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    Terms of Service ↗
                  </a>
                )}
                {venture.legalInfo.contactUrl && (
                  <a
                    href={venture.legalInfo.contactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    Product Contact ↗
                  </a>
                )}
                {venture.legalInfo.contactEmail && (
                  <a
                    href={`mailto:${venture.legalInfo.contactEmail}`}
                    className="text-[#5B5572] hover:text-[#16122B] hover:underline"
                  >
                    {venture.legalInfo.contactEmail}
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#ECE8F6] pt-5">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={venture.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-agency-primary inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0"
            >
              Launch {venture.name}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            {venture.secondaryUrl && (
              <a
                href={venture.secondaryUrl.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-agency-outline inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0"
              >
                {venture.secondaryUrl.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onAskAi(venture)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#DFDAEE] bg-[#F7F5FC] px-4 py-2 text-xs font-semibold text-[#6E46F4] whitespace-nowrap shrink-0 transition-colors hover:border-[#6E46F4]"
            >
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              Ask AI about {venture.name}
            </button>
            <a
              href="#hire-me"
              onClick={onClose}
              className="text-sm font-semibold text-[#6E46F4] hover:underline whitespace-nowrap shrink-0"
            >
              Build something similar →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ConceptModalProps {
  concept: ConceptShowcase | null;
  onClose: () => void;
  onScopeConcept: (concept: ConceptShowcase) => void;
}

export function ConceptModal({ concept, onClose, onScopeConcept }: ConceptModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [concept?.id]);

  useEffect(() => {
    if (!concept) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [concept, onClose]);

  if (!concept) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="concept-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#160D35]/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-[#E5E0F3] bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#ECE8F6] pb-4">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#6E46F4]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{concept.statusLabel}</span>
              <span aria-hidden="true" className="text-[#C8C0E0]">
                ·
              </span>
              <span className="font-normal text-[#5B5572]">{concept.platforms}</span>
            </p>
            <h3
              id="concept-modal-title"
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#16122B]"
            >
              {concept.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#5B5572]">{concept.tagline}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${concept.name} concept details`}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-[#DFDAEE] bg-[#F7F5FC] text-[#5B5572] transition-colors hover:bg-[#EFEBFD] hover:text-[#16122B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E46F4]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 rounded-2xl border border-[#DFDAEE] bg-[#F7F5FC] px-4 py-3 text-xs leading-relaxed text-[#433D5B]">
          <strong className="font-semibold text-[#16122B]">Demonstrative Concept Build:</strong>{' '}
          Created by the Hindara Labs engineering and design studio to illustrate our system
          architecture patterns across {concept.categoryLabel.toLowerCase()}. Not represented as
          completed external client work.
        </div>

        {!imgFailed && (
          <div className="mt-5 overflow-hidden rounded-[18px] border-[2px] border-[#9676FA]/40 bg-[#160D35]">
            <img
              src={concept.imagePath}
              alt={concept.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="aspect-[16/10] max-h-[260px] w-full object-cover"
            />
          </div>
        )}

        <p className="mt-5 text-[15px] leading-relaxed text-[#433D5B]">{concept.summary}</p>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <h4 className="font-display text-sm font-bold text-[#16122B]">
              Demonstrated Capabilities
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#433D5B]">
              {concept.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#6E46F4]"
                    aria-hidden="true"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E5E0F3] bg-[#F7F5FC] p-4">
            <h4 className="font-display text-sm font-bold text-[#16122B]">
              Reference Architecture
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-[#433D5B]">
              {concept.architectureHighlights.map((item) => (
                <li
                  key={item}
                  className="border-b border-[#E5E0F3] pb-2 last:border-b-0 last:pb-0"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#ECE8F6] pt-5">
          <button
            type="button"
            onClick={() => onScopeConcept(concept)}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gradient-to-r from-[#8C6BF8] to-[#6E46F4] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all hover:from-[#9A7BFF] hover:to-[#5832DC]"
          >
            Scope Similar Architecture
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-sm font-semibold text-[#5B5572] hover:text-[#16122B]"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}
