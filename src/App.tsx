import { useState, useEffect, useCallback, useRef } from 'react';
import { ActiveEffect, Particle } from './types';
import ControlDashboard from './components/ControlDashboard';
import SnowflakeParticle from './components/SnowflakeParticle';
import BalloonParticle from './components/BalloonParticle';

// Elegant color palette for Balloons
const BALLOON_COLORS = [
  '#991b1b', // Burgundy Red
  '#1e3a8a', // Corporate Navy
  '#065f46', // Emerald Green
  '#b45309', // Royal Amber/Gold
  '#581c87', // Rich Plum
  '#334155', // Slate Charcoal
];

// Snowflake symbols
const SNOWFLAKE_SYMBOLS = ['❄', '❅', '❆'];

export default function App() {
  const [activeEffect, setActiveEffect] = useState<ActiveEffect>('none');
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [particles, setParticles] = useState<Particle[]>([]);

  // Use refs to hold intervals so they can be securely cleaned up
  const spawnIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Clear existing spawning activity
  const stopSpawning = useCallback(() => {
    if (spawnIntervalRef.current) {
      clearInterval(spawnIntervalRef.current);
      spawnIntervalRef.current = null;
    }
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
  }, []);

  // Remove a completed particle by id
  const handleParticleComplete = useCallback((id: string) => {
    setParticles(prev => prev.filter(p => p.id !== id));
  }, []);

  // Erase all active particles from screen immediately
  const handleClearAll = useCallback(() => {
    stopSpawning();
    setActiveEffect('none');
    setTimeLeft(0);
    setParticles([]);
  }, [stopSpawning]);

  // Activate dynamic spawning
  const triggerEffect = useCallback((effect: 'snowflakes' | 'balloons') => {
    // Clear any active spawn running
    stopSpawning();
    setActiveEffect(effect);
    setTimeLeft(5.0);

    // 1. Spawning Interval
    const spawnRate = effect === 'snowflakes' ? 100 : 180; // milliseconds between spawns

    spawnIntervalRef.current = setInterval(() => {
      const id = `${effect}-${Math.random().toString(36).slice(2, 9)}`;
      const x = Math.random() * 90 + 5; // Keep 5vw margin from edges for aesthetics

      const newParticle: Particle = {
        id,
        type: effect === 'snowflakes' ? 'snowflake' : 'balloon',
        x,
        // Medium size definition according to instructions
        size: effect === 'snowflakes' 
          ? Math.random() * 10 + 18    // 18px to 28px representing medium snowflake
          : Math.random() * 12 + 32,   // 32px to 44px representing medium balloon
        duration: effect === 'snowflakes'
          ? Math.random() * 2 + 3.5    // 3.5s to 5.5s fall transit time
          : Math.random() * 2 + 4.0,   // 4.0s to 6.0s rise transit time
        color: effect === 'balloons' 
          ? BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)] 
          : undefined,
        symbol: effect === 'snowflakes'
          ? SNOWFLAKE_SYMBOLS[Math.floor(Math.random() * SNOWFLAKE_SYMBOLS.length)]
          : undefined,
        swayAmplitude: Math.random() * 3 + 2, // 2vw to 5vw sway range
        rotationSpeed: (Math.random() * 1.5 + 0.5) * (Math.random() > 0.5 ? 1 : -1), // rotational direction and speed
      };

      setParticles(prev => [...prev, newParticle]);
    }, spawnRate);

    // 2. Countdown State Tracker (ticks every 100ms for responsiveness)
    countdownIntervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 0.1) {
          // Clear active spawning after exactly 5 seconds
          if (spawnIntervalRef.current) clearInterval(spawnIntervalRef.current);
          if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
          setActiveEffect('none');
          return 0;
        }
        return prev - 0.1;
      });
    }, 100);

  }, [stopSpawning]);

  // Handle unmount safely
  useEffect(() => {
    return () => stopSpawning();
  }, [stopSpawning]);

  return (
    <div className="flex flex-col h-screen w-screen border-8 border-slate-200 bg-slate-50 text-slate-900 font-sans antialiased overflow-hidden">
      
      {/* Atmos Header */}
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center shadow-sm relative z-40">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm"></div>
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-800 uppercase">Atmos Systems</span>
        </div>
        <nav className="hidden md:flex space-x-6 text-sm font-medium text-slate-500">
          <a href="#" className="text-indigo-600 border-b-2 border-indigo-600 pb-1">Simulator</a>
          <a href="#" className="hover:text-slate-800 transition-colors">Analytics</a>
          <a href="#" className="hover:text-slate-800 transition-colors">Deployment</a>
        </nav>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">System Status</p>
            <p className="text-xs font-bold text-green-500 uppercase">Ready</p>
          </div>
          <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-600 text-sm">
            AS
          </div>
        </div>
      </header>

      {/* Main Viewport Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 text-center relative">
        
        {/* Core Interaction Console */}
        <ControlDashboard
          activeEffect={activeEffect}
          timeLeft={timeLeft}
          onTriggerEffect={triggerEffect}
          onClear={handleClearAll}
          totalParticles={particles.length}
        />

        {/* Professional Metrics Metadata Row */}
        <div className="mt-12 grid grid-cols-3 gap-6 md:gap-12 text-left relative z-10 w-full max-w-2xl px-4">
          <div className="border-l-2 border-slate-200 pl-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase mb-1">Concurrency</h4>
            <p className="text-xl font-mono text-slate-700">
              {activeEffect !== 'none' ? `${timeLeft.toFixed(1)}s active` : '0.0s latency'}
            </p>
          </div>
          <div className="border-l-2 border-slate-200 pl-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase mb-1">Physics Engine</h4>
            <p className="text-xl font-mono text-slate-700">
              {activeEffect === 'snowflakes' ? 'Fall-v3.2' : activeEffect === 'balloons' ? 'Buoyancy-v1' : 'Standard-V3'}
            </p>
          </div>
          <div className="border-l-2 border-slate-200 pl-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase mb-1">Rendering</h4>
            <p className="text-xl font-mono text-slate-700">
              {particles.length > 0 ? `${particles.length} entities` : 'GPU Accelerated'}
            </p>
          </div>
        </div>
      </main>

      {/* Dynamic Simulation Layer - full screen viewport container */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
        {particles.map(particle => {
          if (particle.type === 'snowflake') {
            return (
              <SnowflakeParticle
                key={particle.id}
                particle={particle}
                onComplete={handleParticleComplete}
              />
            );
          } else {
            return (
              <BalloonParticle
                key={particle.id}
                particle={particle}
                onComplete={handleParticleComplete}
              />
            );
          }
        })}
      </div>

      {/* Polish-themed Footer */}
      <footer className="bg-white border-t border-slate-200 px-8 py-3 flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest relative z-40">
        <span>© 2026 Atmos Simulation Interface</span>
        <span>Build 1.0.4-Stable</span>
        <span>Region: us-east-simulation</span>
      </footer>
    </div>
  );
}
