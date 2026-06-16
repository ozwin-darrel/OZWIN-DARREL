import { Snowflake, Sparkles } from 'lucide-react';
import { ActiveEffect } from '../types';

interface ControlDashboardProps {
  activeEffect: ActiveEffect;
  timeLeft: number; // in seconds, e.g., 5.0 to 0.0
  onTriggerEffect: (effect: 'snowflakes' | 'balloons') => void;
  onClear: () => void;
  totalParticles: number;
}

export default function ControlDashboard({
  activeEffect,
  timeLeft,
  onTriggerEffect,
  onClear,
  totalParticles
}: ControlDashboardProps) {
  // Percentage for progress indicators
  const progressPercent = (timeLeft / 5) * 100;

  return (
    <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden p-8 md:p-12 flex flex-col gap-8 relative z-50">
      
      {/* Visual Simulation Polish-focused Header */}
      <div className="text-center flex flex-col gap-4">
        <div className="inline-flex items-center justify-center gap-1.5 self-center text-xs tracking-[0.16em] uppercase text-indigo-600 font-mono font-bold">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
          Interactive Sequence Simulator
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
          Visual Layer Simulation
        </h1>
        <p className="font-sans text-sm md:text-base text-slate-500 leading-relaxed max-w-lg mx-auto">
          Initialize environmental physics overlays to test viewport rendering performance. Select a primitive type to begin the 5-second sequence.
        </p>
      </div>

      {/* Button Panel matching the specific card layout */}
      <div className="grid grid-cols-2 gap-6 md:gap-8 w-full">
        {/* Snowflakes Button */}
        <button
          onClick={() => onTriggerEffect('snowflakes')}
          className={`group flex flex-col items-center p-6 md:p-8 rounded-xl border-2 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer w-full text-center ${
            activeEffect === 'snowflakes'
              ? 'border-indigo-600 bg-indigo-50/70 shadow-sm'
              : 'border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-slate-100/50'
          }`}
        >
          <div className="w-14 h-14 md:w-16 md:h-16 bg-white shadow-sm rounded-full flex items-center justify-center mb-4 text-2xl group-hover:scale-110 transition-transform">
            <Snowflake className={`w-6 h-6 md:w-7 md:h-7 ${activeEffect === 'snowflakes' ? 'text-indigo-600 animate-spin-slow' : 'text-slate-600'}`} />
          </div>
          <span className="font-bold text-slate-800 text-sm md:text-base">Snowflakes</span>
          <span className="text-[10px] md:text-xs text-slate-400 mt-2 uppercase tracking-tighter">Top-to-Bottom Physics</span>
        </button>

        {/* Balloons Button */}
        <button
          onClick={() => onTriggerEffect('balloons')}
          className={`group flex flex-col items-center p-6 md:p-8 rounded-xl border-2 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer w-full text-center ${
            activeEffect === 'balloons'
              ? 'border-pink-600 bg-pink-50/70 shadow-sm'
              : 'border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-slate-100/50'
          }`}
        >
          <div className="w-14 h-14 md:w-16 md:h-16 bg-white shadow-sm rounded-full flex items-center justify-center mb-4 text-2xl group-hover:scale-110 transition-transform">
            <span className="text-xl md:text-2xl">🎈</span>
          </div>
          <span className="font-bold text-slate-800 text-sm md:text-base">Balloons</span>
          <span className="text-[10px] md:text-xs text-slate-400 mt-2 uppercase tracking-tighter">Bottom-to-Top Buoyancy</span>
        </button>
      </div>

      {/* Formal Information & Timeline Status */}
      <div className="bg-slate-50/80 rounded-xl border border-slate-200 p-4 shrink-0 flex flex-col gap-3">
        <div className="flex justify-between items-center text-xs font-mono text-slate-500">
          <span>Simulation Sequence:</span>
          <span className={`font-semibold ${
            activeEffect === 'snowflakes' ? 'text-indigo-600' : activeEffect === 'balloons' ? 'text-rose-600' : 'text-slate-400'
          }`}>
            {activeEffect === 'snowflakes' ? '❄ SNOWFALL SEQUENCE RUNNING' : activeEffect === 'balloons' ? '🎈 BALLOONS INJECTED' : '■ SYSTEM READY'}
          </span>
        </div>

        {/* Timer Bar or Message */}
        {activeEffect !== 'none' ? (
          <div className="flex flex-col gap-2">
            <div className="w-full h-2 bg-slate-200/60 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-100 ease-linear ${
                  activeEffect === 'snowflakes' ? 'bg-indigo-600' : 'bg-pink-600'
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-slate-400 font-sans">
              <span>Time Remaining</span>
              <span className="font-bold tabular-nums text-slate-700">{timeLeft.toFixed(1)}s</span>
            </div>
          </div>
        ) : (
          <div className="text-center py-1 text-xs text-slate-400 font-sans italic">
            No dynamic elements active. Click a button to begin the 5-second trial.
          </div>
        )}
      </div>

      {/* Stats and Reset Footer */}
      <div className="flex justify-between items-center text-xs text-slate-400 font-sans font-medium border-t border-slate-150 pt-4">
        <div>
          Active elements on screen: <span className="font-mono font-bold text-slate-700">{totalParticles}</span>
        </div>
        {totalParticles > 0 && (
          <button 
            onClick={onClear}
            className="text-slate-500 hover:text-slate-800 transition-colors cursor-pointer border border-slate-200 hover:border-slate-300 rounded px-3 py-1.5 bg-white hover:bg-slate-50 font-bold uppercase tracking-wider text-[10px]"
          >
            Reset Overlay
          </button>
        )}
      </div>
    </div>
  );
}
