import { motion } from 'motion/react';
import { Particle } from '../types';

interface BalloonParticleProps {
  particle: Particle;
  onComplete: (id: string) => void;
  key?: string;
}

export default function BalloonParticle({ particle, onComplete }: BalloonParticleProps) {
  const swayKeyframes = [
    `${particle.x}vw`,
    `${particle.x + particle.swayAmplitude}vw`,
    `${particle.x - particle.swayAmplitude}vw`,
    `${particle.x + particle.swayAmplitude}vw`,
    `${particle.x}vw`
  ];

  const rotationKeyframes = [
    -5,
    10,
    -10,
    8,
    -5
  ];

  // Colors mapping for SVG filling
  const balloonColor = particle.color || '#991b1b'; // fallback to dark red

  return (
    <motion.div
      initial={{ 
        y: '110vh', 
        x: `${particle.x}vw`, 
        opacity: 0,
        scale: 0.8,
        rotate: -5
      }}
      animate={{ 
        y: '-15vh', 
        x: swayKeyframes,
        opacity: [0, 0.95, 0.95, 0.8, 0],
        rotate: rotationKeyframes,
        scale: 1
      }}
      transition={{ 
        duration: particle.duration,
        ease: 'easeInOut', // Slight easing to simulate rising in air currents
      }}
      onAnimationComplete={() => onComplete(particle.id)}
      className="absolute pointer-events-none select-none z-10"
      style={{
        width: particle.size,
        height: particle.size * 1.5, // taller container for string
      }}
    >
      <svg
        viewBox="0 0 100 150"
        className="w-full h-full drop-shadow-md"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={`gloss-${particle.id}`} cx="35%" cy="30%" r="55%" fx="30%" fy="25%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
            <stop offset="35%" stopColor={balloonColor} stopOpacity="0.8" />
            <stop offset="100%" stopColor={balloonColor} />
          </radialGradient>
        </defs>

        {/* Balloon Body: Tear shape */}
        <path
          d="M 50 10 C 20 10, 10 45, 10 65 C 10 90, 35 105, 50 105 C 65 105, 90 90, 90 65 C 90 45, 80 10, 50 10 Z"
          fill={`url(#gloss-${particle.id})`}
        />

        {/* Small Tie Knot at the bottom */}
        <polygon
          points="50,105 44,113 56,113"
          fill={balloonColor}
        />

        {/* Balloon String */}
        <path
          d="M 50 113 Q 54 125 48 135 T 52 148"
          stroke="#475569" // slate600 representation for elegant string
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Elegant circular highlight reflection */}
        <ellipse
          cx="33"
          cy="38"
          rx="10"
          ry="15"
          fill="#ffffff"
          opacity="0.3"
          transform="rotate(-15, 33, 38)"
        />
      </svg>
    </motion.div>
  );
}
