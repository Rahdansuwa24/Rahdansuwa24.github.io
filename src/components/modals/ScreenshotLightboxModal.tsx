import React, { useEffect } from 'react';
import { Project } from '../../types';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ScreenshotLightboxModalProps {
  project: Project | null;
  slotIndex: number;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

export const ScreenshotLightboxModal: React.FC<ScreenshotLightboxModalProps> = ({
  project,
  slotIndex,
  onSelectIndex,
  onClose
}) => {
  const slots = project?.screenshotSlots ?? [];
  const total = slots.length;
  const activeSlot = slots[slotIndex];

  useEffect(() => {
    if (!project || !activeSlot) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && total > 1) {
        onSelectIndex((slotIndex + 1) % total);
      } else if (e.key === 'ArrowLeft' && total > 1) {
        onSelectIndex((slotIndex - 1 + total) % total);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, activeSlot, slotIndex, total, onSelectIndex, onClose]);

  if (!project || !activeSlot || !activeSlot.imagePath) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-title"
        className="w-full max-w-5xl rounded-2xl bg-surface-light dark:bg-[#070D1B] border border-stroke-light dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-stroke-light dark:border-slate-800">
          <div className="text-left min-w-0">
            <div className="font-mono text-[11px] text-cyan-600 dark:text-cyan-400 truncate">
              {project.title}
            </div>
            <h3 id="lightbox-title" className="text-sm sm:text-base font-bold text-gray-950 dark:text-white truncate">
              {activeSlot.label}: {activeSlot.caption}
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Screenshot Preview"
            className="p-2.5 rounded-xl text-gray-500 hover:text-gray-900 dark:text-slate-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Full Image Canvas */}
        <div className="relative bg-slate-950 flex items-center justify-center p-3 sm:p-6 max-h-[75vh]">
          <img
            src={activeSlot.imagePath}
            alt={activeSlot.caption}
            className="max-h-[65vh] w-auto max-w-full object-contain rounded-lg shadow-xl border border-slate-800"
          />

          {total > 1 && (
            <>
              <button
                onClick={() => onSelectIndex((slotIndex - 1 + total) % total)}
                aria-label="Previous Screenshot"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-cyan-500 text-white hover:text-slate-950 border border-white/15 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => onSelectIndex((slotIndex + 1) % total)}
                aria-label="Next Screenshot"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-cyan-500 text-white hover:text-slate-950 border border-white/15 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Footer Thumbnails / Indicator */}
        {total > 1 && (
          <div className="px-5 py-3 border-t border-stroke-light dark:border-slate-800 flex items-center justify-between gap-3 overflow-x-auto">
            <div className="flex items-center gap-2">
              {slots.map((slot, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelectIndex(idx)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-colors min-h-[44px] whitespace-nowrap ${
                    idx === slotIndex
                      ? 'bg-cyan-500 text-slate-950 font-bold'
                      : 'bg-slate-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300 hover:border-cyan-500/40 border border-transparent'
                  }`}
                >
                  {idx + 1}. {slot.label}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs text-gray-500 dark:text-slate-400 flex-shrink-0">
              {slotIndex + 1} / {total}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScreenshotLightboxModal;
