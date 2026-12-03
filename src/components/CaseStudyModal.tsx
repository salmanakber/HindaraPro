import { useEffect, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import type { ClientCaseStudy } from '../data/portfolio';

interface CaseStudyModalProps {
  project: ClientCaseStudy | null;
  onClose: () => void;
  onRequestSimilar: (project: ClientCaseStudy) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onRequestSimilar,
}: CaseStudyModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#160D35]/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-[#E5E0F3] bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#ECE8F6] pb-4">
          <div>
            <p className="font-mono text-xs text-[#5B5572]">
              <span className="font-semibold text-[#6E46F4]">{project.index}</span>
              <span aria-hidden="true" className="mx-2 text-[#C8C0E0]">
                ·
              </span>
              <span>{project.industry}</span>
              <span aria-hidden="true" className="mx-2 text-[#C8C0E0]">
                ·
              </span>
              <span>{project.timeline}</span>
            </p>
            <h3
              id="case-study-modal-title"
              className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#16122B]"
            >
              {project.clientName}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#5B5572]">{project.title}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.clientName} case study`}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-[#DFDAEE] bg-[#F7F5FC] text-[#5B5572] transition-colors hover:bg-[#EFEBFD] hover:text-[#16122B]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!imgFailed && (
          <div className="mt-5 overflow-hidden rounded-[18px] border-[2px] border-[#9676FA]/40 bg-[#160D35]">
            <img
              src={project.imagePath}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="aspect-[16/10] max-h-[280px] w-full object-cover"
            />
          </div>
        )}

        <div className="mt-5 rounded-2xl border border-[#E5E0F3] bg-[#F7F5FC] p-4">
          <p className="font-mono text-xs font-semibold text-[#6E46F4]">
            Verified Outcome · {project.outcomeMetric}
          </p>
          <p className="mt-1 text-sm font-medium text-[#16122B]">{project.outcomeDetail}</p>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#433D5B]">
          <div>
            <h4 className="font-display text-sm font-bold text-[#16122B]">The Challenge</h4>
            <p className="mt-1">{project.challenge}</p>
          </div>
          <div>
            <h4 className="font-display text-sm font-bold text-[#16122B]">
              Architecture &amp; Execution
            </h4>
            <p className="mt-1">{project.architectureSolution}</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 border-t border-[#ECE8F6] pt-5 sm:grid-cols-2">
          <div>
            <h4 className="font-display text-sm font-bold text-[#16122B]">Shipped Deliverables</h4>
            <ul className="mt-2.5 space-y-2 text-sm text-[#433D5B]">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6E46F4]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[#E5E0F3] bg-[#F7F5FC] p-4">
            <h4 className="font-display text-sm font-bold text-[#16122B]">Technical Stack</h4>
            <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-[#433D5B]">
              {project.stack.map((tech) => (
                <li key={tech}>— {tech}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#ECE8F6] pt-5">
          <button
            type="button"
            onClick={() => onRequestSimilar(project)}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gradient-to-r from-[#8C6BF8] to-[#6E46F4] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all hover:from-[#9A7BFF] hover:to-[#5832DC]"
          >
            Request Similar Build
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <a
            href={project.previewUrl}
            onClick={(e) => {
              e.preventDefault();
              onClose();
              window.history.pushState({}, '', project.previewUrl);
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
            className="text-sm font-semibold text-[#16122B] hover:text-[#6E46F4] hover:underline"
          >
            Open full archive page →
          </a>
        </div>
      </div>
    </div>
  );
}
