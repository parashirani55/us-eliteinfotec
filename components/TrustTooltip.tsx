'use client';

import { ReactNode, useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface TrustTooltipProps {
  children: ReactNode;
  content: string;
  eyebrow?: string;
  align?: 'left' | 'right' | 'center';
  placement?: 'top' | 'bottom';
  className?: string;
  tooltipWidthClass?: string;
  fullWidth?: boolean;
  portal?: boolean;
}

export default function TrustTooltip({
  children,
  content,
  eyebrow,
  align = 'left',
  placement = 'top',
  className = '',
  tooltipWidthClass = 'w-72',
  fullWidth = false,
  portal = false,
}: TrustTooltipProps) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipId = useId();

  const updatePortalCoords = useCallback(() => {
    if (!portal || !triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const vw = window.innerWidth;
    const estWidth = 288;
    let left =
      align === 'right'
        ? rect.right - estWidth
        : align === 'center'
        ? rect.left + rect.width / 2 - estWidth / 2
        : rect.left;
    left = Math.max(12, Math.min(left, vw - estWidth - 12));
    const top = placement === 'bottom' ? rect.bottom + 8 : rect.top - 8;
    setCoords({ top, left });
  }, [align, placement, portal]);

  useEffect(() => {
    if (!open || !portal) return;
    updatePortalCoords();
    window.addEventListener('scroll', updatePortalCoords, true);
    window.addEventListener('resize', updatePortalCoords);
    return () => {
      window.removeEventListener('scroll', updatePortalCoords, true);
      window.removeEventListener('resize', updatePortalCoords);
    };
  }, [open, portal, updatePortalCoords]);

  const horizontalPos =
    align === 'right'
      ? 'left-0 sm:left-auto sm:right-0'
      : align === 'center'
      ? 'left-0 sm:left-1/2 sm:-translate-x-1/2'
      : 'left-0';

  const verticalPos =
    placement === 'bottom' ? 'top-full mt-2.5' : 'bottom-full mb-2.5';

  const tooltipBody = (
    <>
      {eyebrow && (
        <div className="font-mono text-[10px] font-semibold tracking-[0.5px] text-light-secondary-container uppercase mb-1">
          {eyebrow}
        </div>
      )}
      <p className="font-body text-xs leading-relaxed text-light-on-primary/95">
        {content}
      </p>
    </>
  );

  return (
    <div
      ref={triggerRef}
      className={`relative ${fullWidth ? 'w-full' : 'inline-flex'} ${className}`}
      tabIndex={0}
      aria-describedby={open ? tooltipId : undefined}
      onMouseEnter={() => {
        if (portal) updatePortalCoords();
        setOpen(true);
      }}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => {
        if (portal) updatePortalCoords();
        setOpen(true);
      }}
      onBlur={() => setOpen(false)}
      onClick={() => {
        if (portal) updatePortalCoords();
        setOpen((prev) => !prev);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false);
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (portal) updatePortalCoords();
          setOpen((prev) => !prev);
        }
      }}
    >
      {children}

      {!portal && (
        <AnimatePresence>
          {open && (
            <motion.div
              id={tooltipId}
              role="tooltip"
              initial={{ opacity: 0, y: placement === 'bottom' ? -5 : 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: placement === 'bottom' ? -4 : 4, scale: 0.98 }}
              transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
              className={`pointer-events-none absolute ${verticalPos} ${horizontalPos} ${tooltipWidthClass} max-w-[calc(100vw-2rem)] p-3.5 rounded-xl bg-light-primary text-light-on-primary border border-light-secondary-container/40 shadow-xl z-50 text-left`}
            >
              {tooltipBody}
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {portal &&
        open &&
        coords &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            id={tooltipId}
            role="tooltip"
            style={{
              position: 'fixed',
              top: coords.top,
              left: coords.left,
              transform: placement === 'bottom' ? 'translateY(0)' : 'translateY(-100%)',
            }}
            className={`pointer-events-none ${tooltipWidthClass} max-w-[calc(100vw-2rem)] p-3.5 rounded-xl bg-light-primary text-light-on-primary border border-light-secondary-container/40 shadow-xl z-[70] text-left`}
          >
            {tooltipBody}
          </div>,
          document.body
        )}
    </div>
  );
}
