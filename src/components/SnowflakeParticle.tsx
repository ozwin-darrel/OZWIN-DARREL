import { motion } from 'motion/react';
import { Particle } from '../types';

interface SnowflakeParticleProps {
  particle: Particle;
  onComplete: (id: string) => void;
  key?: string;
}

export default function SnowflakeParticle({ particle, onComplete }: SnowflakeParticleProps) {
  const swayKeyframes = [
    `${particle.x}vw`,
    `${particle.x - particle.swayAmplitude}vw`,
    `${particle.x + particle.swayAmplitude}vw`,
    `${particle.x - particle.swayAmplitude}vw`,
    `${particle.x}vw`
  ];

  return (
    <motion.div
      initial={{ 
        y: '-10vh', 
        x: `${particle.x}vw`, 
        opacity: 0, 
        rotate: 0,
        scale: 0.8
      }}
      animate={{ 
        y: '110vh', 
        x: swayKeyframes,
        opacity: [0, 0.9, 0.9, 0.6, 0],
        rotate: particle.rotationSpeed * 360,
        scale: 1
      }}
      transition={{ 
        duration: particle.duration,
        ease: 'linear',
      }}
      onAnimationComplete={() => onComplete(particle.id)}
      className="absolute pointer-events-none select-none text-slate-400 font-sans"
      style={{ 
        fontSize: particle.size,
        textShadow: '0 0 8px rgba(255, 255, 255, 0.6)',
        color: 'rgba(219, 234, 254, 0.95)', // elegant soft ice blue
      }}
    >
      {particle.symbol || '❄'}
    </motion.div>
  );
}
