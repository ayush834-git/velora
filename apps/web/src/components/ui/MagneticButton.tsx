'use client';

import { useRef } from 'react';
import { motion, useSpring } from 'framer-motion';

interface Props {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  'data-cursor'?: string;
  variant?: 'gold' | 'ghost';
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export default function MagneticButton({
  children,
  className = '',
  onClick,
  variant = 'gold',
  disabled = false,
  type = 'button',
  ...rest
}: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useSpring(0, { stiffness: 300, damping: 24 });
  const y = useSpring(0, { stiffness: 300, damping: 24 });

  const onMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.25);
    y.set((e.clientY - cy) * 0.25);
  };

  const onMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    'relative inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3 rounded-full font-body text-xs font-normal tracking-[0.18em] uppercase whitespace-nowrap overflow-hidden transition-all duration-400 cursor-pointer';
  const gold =
    'bg-[#C9A84C] text-[#1A1A2E] border border-[#9A7420]/25 hover:bg-[#d2b35b] hover:shadow-[0_10px_28px_rgba(201,168,76,0.3)]';
  const ghost =
    'border border-[#1A1A2E]/20 text-[#1A1A2E] bg-white/50 backdrop-blur-sm hover:border-[#9A7420]/60 hover:bg-white/80';

  return (
    <motion.button
      ref={ref}
      type={type}
      style={{ x, y }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variant === 'gold' ? gold : ghost} ${className}`}
      data-cursor="SPIN"
      {...rest}
    >
      {children}
    </motion.button>
  );
}
