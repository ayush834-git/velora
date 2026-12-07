'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function VeloraCursor() {
  const [label, setLabel] = useState('');
  const [hoverVariant, setHoverVariant] = useState<'default' | 'interactive' | 'labeled'>('default');
  const [visible, setVisible] = useState(false);

  const visibleRef = useRef(false);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 180, damping: 24, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 180, damping: 24, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

    const hideCursor = () => {
      if (visibleRef.current) {
        visibleRef.current = false;
        setVisible(false);
      }
      document.body.classList.remove('velora-cursor-active');
    };

    const showCursor = (x: number, y: number) => {
      mouseX.set(x);
      mouseY.set(y);
      if (!visibleRef.current) {
        ringX.jump(x);
        ringY.jump(y);
        visibleRef.current = true;
        setVisible(true);
      }
      document.body.classList.add('velora-cursor-active');
    };

    if (!finePointer.matches) {
      hideCursor();
      return;
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        hideCursor();
        return;
      }

      showCursor(e.clientX, e.clientY);

      const target = e.target as HTMLElement | null;
      const closestLabeled = target?.closest('[data-cursor]') as HTMLElement | null;
      if (closestLabeled) {
        const nextLabel = closestLabeled.dataset.cursor || '';
        setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
        setHoverVariant(nextLabel ? 'labeled' : 'interactive');
        return;
      }

      setLabel((prev) => (prev === '' ? prev : ''));
      const isInteractive = Boolean(
        target?.closest('a, button, [role="button"], [data-cursor-hover], .floating-card, .mood-card')
      );
      setHoverVariant(isInteractive ? 'interactive' : 'default');
    };

    const onMouseLeave = () => {
      hideCursor();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('blur', onMouseLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('blur', onMouseLeave);
      document.body.classList.remove('velora-cursor-active');
    };
  }, [mouseX, mouseY, ringX, ringY]);

  if (!visible) return null;

  const isLabeled = hoverVariant === 'labeled' && label.length > 0;
  const isInteractive = hoverVariant !== 'default';

  return (
    <>
      <motion.div
        aria-hidden="true"
        data-velora-cursor="dot"
        className="fixed top-0 left-0 z-[10003] pointer-events-none"
        style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          className="w-2 h-2 rounded-full bg-[#C9A84C] ring-1 ring-[#1A1A2E]/45 shadow-[0_0_8px_rgba(201,168,76,0.45)]"
          animate={{ scale: isLabeled ? 0 : isInteractive ? 0.85 : 1 }}
          transition={{ duration: 0.16 }}
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        data-velora-cursor="ring"
        className="fixed top-0 left-0 z-[10002] pointer-events-none flex items-center justify-center"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          className="w-8 h-8 rounded-full border-[1.5px] flex items-center justify-center shadow-[0_0_0_1px_rgba(245,240,232,0.45)]"
          animate={{
            scale: isLabeled ? 2 : isInteractive ? 1.4 : 1,
            borderColor: isInteractive ? '#C9A84C' : 'rgba(26, 26, 46, 0.72)',
            backgroundColor: isLabeled
              ? 'rgba(245, 240, 232, 0.92)'
              : isInteractive
                ? 'rgba(201, 168, 76, 0.14)'
                : 'rgba(245, 240, 232, 0.12)',
          }}
          transition={{ duration: 0.24, ease: [0.34, 1.56, 0.64, 1] }}
        >
          {isLabeled && (
            <motion.span
              className="text-[8px] font-mono font-medium tracking-[0.14em] uppercase text-[#1A1A2E]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.15 }}
            >
              {label}
            </motion.span>
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
