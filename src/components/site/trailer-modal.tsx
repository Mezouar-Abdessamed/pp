import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { media } from "@/lib/media";

export function TrailerModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label="Pass or Perish official trailer"
      onClose={onClose}
      onCancel={onClose}
      className="m-auto w-[min(1100px,calc(100%-2rem))] border border-input bg-night p-0 text-foreground shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <span className="eyebrow">Official trailer</span>
          <p className="font-display text-sm text-foreground">Enter the cursed department</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close trailer" className="flex size-10 items-center justify-center border border-border text-gold hover:border-gold">
          <X size={18} />
        </button>
      </div>
      {open && <video src={media.trailer} controls autoPlay playsInline className="aspect-video w-full bg-night" />}
    </dialog>
  );
}
