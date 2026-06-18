import type { StairResults } from '../types';

interface NotchDetailsProps {
  results: StairResults;
}

function DepthBadge({ status }: { status: StairResults['depthStatus'] }) {
  if (status === 'ok') {
    return (
      <span className="inline-block px-2 py-0.5 rounded text-xs font-semibold bg-green-100 text-green-700">
        OK (≥90 mm)
      </span>
    );
  }
  if (status === 'warning') {
    return (
      <span className="inline-block px-2 py-0.5 rounded text-xs font-semibold bg-yellow-100 text-yellow-700">
        VAROITUS (60–89 mm)
      </span>
    );
  }
  return (
    <span className="inline-block px-2 py-0.5 rounded text-xs font-semibold bg-red-100 text-red-700">
      VAARALLINEN (&lt;60 mm)
    </span>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-baseline py-1.5 border-b border-amber-200/60 last:border-0">
      <span className="text-gray-700">{label}</span>
      <span className="font-semibold text-gray-900 tabular-nums">{value}</span>
    </div>
  );
}

export default function NotchDetails({ results }: NotchDetailsProps) {
  const minBoardWidth = Math.ceil(results.notchDepthPerp + 90);

  return (
    <div className="bg-amber-50 border border-amber-200 shadow-sm rounded-xl p-4 sm:p-6">
      <h2 className="text-lg font-semibold text-amber-800 mb-4">
        🪚 Loven mitat (per askelma)
      </h2>

      <div className="space-y-0.5 text-sm sm:text-base">
        <Row
          label="Lovenleveys (vaakasuora):"
          value={`${results.notchWidth.toFixed(0)} mm`}
        />
        <Row
          label="Lovenkorkeus (pystysuora):"
          value={`${results.notchHeight.toFixed(0)} mm`}
        />
        <Row
          label="Sahauskulma:"
          value={`${results.notchAngleDeg.toFixed(1)}°`}
        />
        <Row
          label="Rungon yläpään leikkaus:"
          value={`${results.topCutAngleDeg.toFixed(1)}°`}
        />
        <Row
          label="Rungon alapään leikkaus:"
          value={`${results.bottomCutAngleDeg.toFixed(1)}°`}
        />
        <div className="flex justify-between items-center py-1.5 border-b border-amber-200/60">
          <span className="text-gray-700">Jäljelle jäävä runkosyvyys:</span>
          <div className="flex items-center gap-2">
            <span
              className={`font-semibold tabular-nums ${
                results.depthStatus === 'ok'
                  ? 'text-green-600'
                  : results.depthStatus === 'warning'
                    ? 'text-yellow-600'
                    : 'text-red-600'
              }`}
            >
              {results.remainingDepth.toFixed(0)} mm
            </span>
            <DepthBadge status={results.depthStatus} />
          </div>
        </div>
        <Row
          label="Tarvittava aihion pituus:"
          value={`${results.requiredBlankLength.toFixed(0)} mm`}
        />
      </div>

      {results.depthStatus === 'warning' && (
        <p className="mt-4 text-sm text-yellow-700 bg-yellow-100 rounded-lg p-3">
          ⚠️ Jäljelle jäävä syvyys on pieni. Harkitse leveämpää lankkua.
        </p>
      )}
      {results.depthStatus === 'danger' && (
        <p className="mt-4 text-sm text-red-700 bg-red-100 rounded-lg p-3">
          🚨 Runko liian kapea! Käytä leveämpää lankkua (suositus min.{' '}
          {minBoardWidth} mm).
        </p>
      )}
    </div>
  );
}
