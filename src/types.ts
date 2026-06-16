export interface Particle {
  id: string;
  type: 'snowflake' | 'balloon';
  x: number; // percentage left (0 to 100)
  size: number; // size in px (medium size: 18px-28px for snowflake, 32px-44px for balloon)
  duration: number; // fall/rise duration in seconds
  color?: string; // used for balloons
  symbol?: string; // used for snowflakes (❄, ❅, ❆)
  swayAmplitude: number; // horizontal sway distance (percentage points)
  rotationSpeed: number; // rotation speed for snowflakes
}

export type ActiveEffect = 'none' | 'snowflakes' | 'balloons';
