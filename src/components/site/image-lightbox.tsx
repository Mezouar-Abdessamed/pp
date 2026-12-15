import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export function ImageLightbox({ src, alt, caption, onClose }: { src: string; alt: string; caption?: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog ref={ref} aria-label={alt} onCancel={onClose} onClose={onClose} className="m-auto max-h-[94dvh] w-[min(1400px,calc(100%-1.5rem))] border border-input bg-night p-0 text-foreground">
      <div className="flex items-center justify-between border-b border-border px-4 py-2">
        <p className="font-display text-sm text-gold">{caption ?? alt}</p>
        <button type="button" onClick={onClose} aria-label="Close image" className="flex size-10 items-center justify-center text-gold hover:bg-secondary"><X size={20} /></button>
      </div>
      <button type="button" onClick={onClose} className="block w-full cursor-zoom-out bg-night" aria-label="Close full-size image">
        <img src={src} alt={alt} className="mx-auto max-h-[calc(94dvh-60px)] w-auto max-w-full object-contain" />
      </button>
    </dialog>
  );
}
