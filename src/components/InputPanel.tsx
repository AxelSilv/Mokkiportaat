import { useState } from 'react';
import type { StairInputs } from '../types';
import { validateInputs } from '../lib/calculations';

interface InputPanelProps {
  inputs: StairInputs;
  onChange: (inputs: StairInputs) => void;
}

function NumberInput({
  label,
  value,
  onChange,
  unit,
  min,
  max,
  step = 1,
  error,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  unit: string;
  min?: number;
  max?: number;
  step?: number;
  error?: string;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const shown = draft !== null ? draft : String(value);

  const commit = (raw: string) => {
    if (raw === '' || raw === '-') {
      setDraft(null);
      if (min !== undefined) onChange(min);
      return;
    }
    const num = Number(raw);
    if (Number.isNaN(num)) {
      setDraft(null);
      return;
    }
    let next = num;
    if (min !== undefined) next = Math.max(min, next);
    if (max !== undefined) next = Math.min(max, next);
    setDraft(null);
    onChange(next);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <input
          type="number"
          value={shown}
          min={min}
          max={max}
          step={step}
          onChange={(e) => {
            const raw = e.target.value;
            if (raw === '') {
              setDraft('');
              return;
            }
            setDraft(raw);
            const num = Number(raw);
            if (!Number.isNaN(num)) onChange(num);
          }}
          onBlur={() => {
            if (draft !== null) commit(draft);
          }}
          className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-lg focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
        />
        <span className="text-gray-500 text-sm whitespace-nowrap">{unit}</span>
      </div>
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
  );
}

function SliderInput({
  label,
  value,
  onChange,
  min,
  max,
  step,
  unit,
  error,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  unit: string;
  error?: string;
}) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <span className="text-lg font-semibold text-amber-700">
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-3 accent-amber-600 cursor-pointer"
      />
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
  );
}

export default function InputPanel({ inputs, onChange }: InputPanelProps) {
  const errors = validateInputs(inputs);
  const getError = (field: string) =>
    errors.find((e) => e.field === field)?.message;

  const update = (partial: Partial<StairInputs>) =>
    onChange({ ...inputs, ...partial });

  return (
    <div className="no-print bg-white shadow-sm rounded-xl p-4 sm:p-6">
      <h2 className="text-lg font-semibold text-amber-700 mb-4">Syötteet</h2>

      <div className="flex gap-2 mb-6">
        <button
          type="button"
          onClick={() => update({ inputMode: 'angle-length' })}
          className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-colors ${
            inputs.inputMode === 'angle-length'
              ? 'bg-amber-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Kulma + pituus
        </button>
        <button
          type="button"
          onClick={() => update({ inputMode: 'height-run' })}
          className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-colors ${
            inputs.inputMode === 'height-run'
              ? 'bg-amber-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Korkeus + matka
        </button>
      </div>

      <div className="space-y-4 mb-6">
        {inputs.inputMode === 'angle-length' ? (
          <>
            <SliderInput
              label="Portaiden kulma"
              value={inputs.angleDeg}
              onChange={(v) => update({ angleDeg: v })}
              min={20}
              max={50}
              step={0.5}
              unit="°"
              error={getError('angleDeg')}
            />
            <NumberInput
              label="Rungon pituus"
              value={inputs.stringerLength}
              onChange={(v) => update({ stringerLength: v })}
              unit="mm"
              min={500}
              max={10000}
              error={getError('stringerLength')}
            />
          </>
        ) : (
          <>
            <NumberInput
              label="Kokonaiskorkeus"
              value={inputs.totalRise}
              onChange={(v) => update({ totalRise: v })}
              unit="mm"
              min={200}
              max={5000}
              error={getError('totalRise')}
            />
            <NumberInput
              label="Vaakamatka"
              value={inputs.totalRun}
              onChange={(v) => update({ totalRun: v })}
              unit="mm"
              min={300}
              max={8000}
              error={getError('totalRun')}
            />
          </>
        )}
      </div>

      <h3 className="text-sm font-semibold text-amber-600 uppercase tracking-wide mb-3">
        Lankku ja portaat
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <NumberInput
          label="Lankun leveys"
          value={inputs.boardWidth}
          onChange={(v) => update({ boardWidth: v })}
          unit="mm"
          error={getError('boardWidth')}
        />
        <NumberInput
          label="Lankun paksuus"
          value={inputs.boardThickness}
          onChange={(v) => update({ boardThickness: v })}
          unit="mm"
        />
        <SliderInput
          label="Tavoite-nousu per askelma"
          value={inputs.targetRise}
          onChange={(v) => update({ targetRise: v })}
          min={100}
          max={220}
          step={5}
          unit=" mm"
          error={getError('targetRise')}
        />
        <NumberInput
          label="Portaiden leveys"
          value={inputs.stairWidth}
          onChange={(v) => update({ stairWidth: v })}
          unit="mm"
          error={getError('stairWidth')}
        />
        <NumberInput
          label="Askelman paksuus"
          value={inputs.treadThickness}
          onChange={(v) => update({ treadThickness: v })}
          unit="mm"
        />
        <NumberInput
          label="Lautoja per askelma"
          value={inputs.treadBoardCount}
          onChange={(v) => update({ treadBoardCount: v })}
          unit="kpl"
          min={1}
          max={6}
        />
      </div>
    </div>
  );
}
