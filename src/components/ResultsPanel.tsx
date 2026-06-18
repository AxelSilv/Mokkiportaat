import type { StairResults } from '../types';

interface ResultsPanelProps {
  results: StairResults;
}

function ResultCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white shadow-sm rounded-xl p-4 text-center">
      <div className="text-2xl sm:text-3xl font-bold text-gray-900">{value}</div>
      <div className="text-sm text-gray-500 mt-1">{label}</div>
    </div>
  );
}

export default function ResultsPanel({ results }: ResultsPanelProps) {
  return (
    <div>
      <h2 className="text-lg font-semibold text-amber-700 mb-3">Tulokset</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <ResultCard label="Askelten määrä" value={`${results.stepCount} kpl`} />
        <ResultCard
          label="Nousu per askelma"
          value={`${results.actualRise.toFixed(0)} mm`}
        />
        <ResultCard
          label="Etenemä per askelma"
          value={`${results.actualRun.toFixed(0)} mm`}
        />
        <ResultCard
          label="Portaiden kulma"
          value={`${results.angleDeg.toFixed(1)}°`}
        />
        <ResultCard
          label="Kokonaiskorkeus"
          value={`${results.totalRise.toFixed(0)} mm`}
        />
        <ResultCard
          label="Vaakamatka"
          value={`${results.totalRun.toFixed(0)} mm`}
        />
      </div>
    </div>
  );
}
