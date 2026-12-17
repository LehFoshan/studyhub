import { useState } from 'react';
import { atomModels, type AtomModelId } from '@/data/periodicTable/atomModels';
import BohrModel from './models/BohrModel';
import NuclearModel from './models/NuclearModel';
import PlumPuddingModel from './models/PlumPuddingModel';
import QuantumModel from './models/QuantumModel';
import SolidSphereModel from './models/SolidSphereModel';

interface AtomModelProps {
  symbol: string;
  protons: number;
  neutrons: number;
  shells: number[];
}

const LEGEND = [
  { label: 'Proton', dot: 'bg-primary-700', note: 'positive, in the nucleus' },
  { label: 'Neutron', dot: 'bg-foreground-400', note: 'neutral, in the nucleus' },
  { label: 'Electron', dot: 'bg-accent-600', note: 'negative, outside' },
];

export default function AtomModel({ symbol, protons, neutrons, shells }: AtomModelProps) {
  const [model, setModel] = useState<AtomModelId>('bohr');
  const [paused, setPaused] = useState(false);

  const info = atomModels.find((entry) => entry.id === model) ?? atomModels[3];
  const viewProps = { symbol, protons, neutrons, shells };

  return (
    <div>
      <div className="grid grid-cols-3 gap-1.5">
        {atomModels.map((entry) => {
          const active = entry.id === model;
          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => setModel(entry.id)}
              className={`rounded-lg border px-1.5 py-2 text-[10.5px] font-semibold leading-tight transition-colors cursor-pointer ${
                active
                  ? 'border-primary-600 bg-primary-600 text-background-50'
                  : 'border-background-200 bg-background-50 text-foreground-600 hover:border-primary-300 hover:bg-primary-50'
              }`}
            >
              {entry.short}
            </button>
          );
        })}
      </div>

      <div className={`relative mt-3 rounded-xl border border-background-200 bg-background-50 pt-4 pb-7 ${paused ? 'atom-paused' : ''}`}>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className="absolute right-2 top-2 z-20 w-7 h-7 rounded-full border border-background-200 bg-background-50 text-foreground-500 flex items-center justify-center hover:bg-background-100 cursor-pointer"
          aria-label={paused ? 'Resume animation' : 'Pause animation'}
          title={paused ? 'Resume animation' : 'Pause animation'}
        >
          <i className={`text-sm ${paused ? 'ri-play-line' : 'ri-pause-line'}`}></i>
        </button>

        {model === 'solid' && <SolidSphereModel {...viewProps} />}
        {model === 'plum' && <PlumPuddingModel {...viewProps} />}
        {model === 'nuclear' && <NuclearModel {...viewProps} />}
        {model === 'bohr' && <BohrModel {...viewProps} />}
        {model === 'quantum' && <QuantumModel {...viewProps} />}
      </div>

      {model !== 'solid' && (
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
          {LEGEND.map((item) => (
            <span key={item.label} className="flex items-center gap-1.5 text-[10.5px] text-foreground-600">
              <span className={`w-2.5 h-2.5 rounded-full ${item.dot}`}></span>
              <span className="font-semibold text-foreground-800">{item.label}</span>
              <span className="text-foreground-400">{item.note}</span>
            </span>
          ))}
        </div>
      )}

      <div className="mt-3 rounded-xl border border-background-200 bg-white p-3.5">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <h4 className="font-heading text-sm font-bold text-foreground-950">{info.name}</h4>
          <span className="text-[11px] font-semibold text-primary-700">
            {info.year} · {info.scientist}
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-foreground-700">{info.summary}</p>
        <div className="mt-2.5 space-y-1.5">
          <p className="text-[11px] leading-relaxed text-foreground-600">
            <span className="font-semibold text-foreground-800">Explains: </span>
            {info.evidence}
          </p>
          <p className="text-[11px] leading-relaxed text-foreground-600">
            <span className="font-semibold text-foreground-800">Limitation: </span>
            {info.limitation}
          </p>
        </div>
      </div>
    </div>
  );
}