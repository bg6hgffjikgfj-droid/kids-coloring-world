import React from 'react';
import { motion } from 'motion/react';

interface ConfettiBurstProps {
  active: boolean;
}

const PIECES = [
  { x: -120, y: -90, color: '#EF4444', delay: 0 },
  { x: -80, y: -130, color: '#FACC15', delay: 0.04 },
  { x: -30, y: -145, color: '#22C55E', delay: 0.08 },
  { x: 25, y: -140, color: '#2563EB', delay: 0.02 },
  { x: 85, y: -125, color: '#EC4899', delay: 0.06 },
  { x: 125, y: -85, color: '#8B5CF6', delay: 0.1 },
  { x: -105, y: -40, color: '#F97316', delay: 0.05 },
  { x: 105, y: -40, color: '#38BDF8', delay: 0.07 },
  { x: 0, y: -160, color: '#D4AF37', delay: 0.03 },
];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ active }) => {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
    >
      {PIECES.map((p, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 1, x: 0, y: 0, scale: 0.4, rotate: 0 }}
          animate={{
            opacity: [1, 1, 0],
            x: p.x * 1.4,
            y: p.y * 1.2,
            scale: [0.5, 1.2, 0.8],
            rotate: idx % 2 === 0 ? 180 : -180,
          }}
          transition={{ duration: 0.9, delay: p.delay, ease: 'easeOut' }}
          className="absolute w-4 h-4 rounded-sm"
          style={{ backgroundColor: p.color }}
        />
      ))}
    </div>
  );
};
