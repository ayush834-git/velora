'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function VeloraCursor() {
  const [label, setLabel] = useState('');
  const [isHovering, setIsHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 160, damping: 22 });
  const ringY = useSpring(mouseY, { stiffness: 160, damping: 22 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) {
      document.body.classList.remove('velora-cursor-active');
      return;
    }

    let firstMove = true;
    const onMove = (e: MouseEvent) => {
      if (firstMove) {
        firstMove = false;
        setEnabled(true);
        setVisible(true);
        document.body.classList.add('velora-cursor-active');
      }
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const closest = target?.closest('[data-cursor]') as HTMLElement | null;
      if (closest) {
        setLabel(closest.dataset.cursor || '');
        setIsHovering(true);
      } else {
        setLabel('');
        setIsHovering(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.body.classList.remove('velora-cursor-active');
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 z-[10000] pointer-events-none"
        style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]"
          animate={{ scale: isHovering ? 0 : 1 }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9999] pointer-events-none flex items-center justify-center"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          className="w-8 h-8 rounded-full border border-[#1A1A2E]/65 flex items-center justify-center"
          animate={{
            scale: isHovering ? 2 : 1,
            backgroundColor: isHovering ? 'rgba(201,168,76,0.1)' : 'transparent',
          }}
          transition={{ duration: 0.28, ease: [0.34, 1.56, 0.64, 1] }}
        >
          {label && (
            <motion.span
              className="text-[9px] font-mono tracking-widest uppercase text-[#1A1A2E]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              {label}
            </motion.span>
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
