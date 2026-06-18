import type { StairInputs, StairResults } from '../types';

interface MaterialListProps {
  inputs: StairInputs;
  results: StairResults;
}

export default function MaterialList({
  inputs,
  results,
}: MaterialListProps) {
  const treadCount = results.stepCount + 1;
  const totalTreadBoards = treadCount * inputs.treadBoardCount;
  const treadBoardWidth = Math.ceil(
    inputs.stairWidth / inputs.treadBoardCount,
  );
  const blankLength = Math.ceil(results.requiredBlankLength);

  return (
    <div className="bg-white shadow-sm rounded-xl p-4 sm:p-6">
      <h2 className="text-lg font-semibold text-amber-700 mb-4">
        📋 Materiaalilista
      </h2>

      <ul className="space-y-3 text-gray-800">
        <li className="flex flex-col sm:flex-row sm:justify-between gap-1">
          <span className="font-medium">Runkolankut:</span>
          <span className="tabular-nums">
            2 kpl, {inputs.boardThickness}×{inputs.boardWidth}×{blankLength}{' '}
            mm
          </span>
        </li>
        <li className="flex flex-col sm:flex-row sm:justify-between gap-1">
          <span className="font-medium">Askelmapritsat:</span>
          <span className="tabular-nums">
            {treadCount} kpl × {inputs.treadBoardCount} lautaa ={' '}
            {totalTreadBoards} kpl, {inputs.treadThickness}×{treadBoardWidth}×
            {Math.ceil(results.actualRun)} mm
          </span>
        </li>
      </ul>

      <p className="mt-4 text-sm text-gray-500">
        Ylin taso lasketaan yhdeksi askelmaksi. Muista ostaa ~10% ylijäämä.
      </p>
    </div>
  );
}
