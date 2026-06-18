import type { StairInputs, StairResults } from '../types';

interface StringerDiagramProps {
  inputs: StairInputs;
  results: StairResults;
}

interface Point {
  x: number;
  y: number;
}

export default function StringerDiagram({
  inputs,
  results,
}: StringerDiagramProps) {
  const {
    totalRun,
    totalRise,
    stepCount,
    actualRun,
    actualRise,
    stringerLength,
    angleDeg,
    remainingDepth,
  } = results;
  const boardWidth = inputs.boardWidth;

  const angleRad = (angleDeg * Math.PI) / 180;
  const sinA = Math.sin(angleRad);

  const frontBottom: Point = { x: 0, y: 0 };
  const frontTop: Point = { x: totalRun, y: totalRise };
  const backBottom: Point = { x: -sinA * boardWidth, y: 0 };
  const backTop: Point = { x: totalRun - sinA * boardWidth, y: totalRise };

  const frontProfile: Point[] = [frontBottom];
  for (let i = 1; i <= stepCount; i++) {
    const riserBase = { x: (i - 1) * actualRun, y: (i - 1) * actualRise };
    const treadEnd = { x: i * actualRun, y: i * actualRise };
    if (i === 1) {
      frontProfile.push({ x: riserBase.x, y: i * actualRise });
    } else {
      frontProfile.push({ x: riserBase.x, y: treadEnd.y });
    }
    frontProfile.push(treadEnd);
  }

  const outline: Point[] = [
    ...frontProfile,
    backTop,
    backBottom,
    frontBottom,
  ];

  const pad = { top: 50, right: 50, bottom: 70, left: 60 };
  const maxW = 680;
  const maxH = 440;
  const contentW = totalRun + boardWidth * sinA + 40;
  const contentH = totalRise + 40;
  const s = Math.min(
    (maxW - pad.left - pad.right) / contentW,
    (maxH - pad.top - pad.bottom) / contentH,
  );

  const originY = totalRise + 20;

  const toSvg = (p: Point): Point => ({
    x: pad.left + p.x * s,
    y: pad.top + (originY - p.y) * s,
  });

  const outlineSvg = outline.map(toSvg);
  const pathD =
    outlineSvg.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') +
    ' Z';

  const firstRiserTop = toSvg({ x: 0, y: actualRise });
  const firstTreadEnd = toSvg({ x: actualRun, y: actualRise });
  const firstRiserBase = toSvg({ x: 0, y: 0 });

  const dimOffset = 14;
  const groundY = toSvg({ x: 0, y: 0 }).y;

  const backMid = toSvg({
    x: (backBottom.x + backTop.x) / 2,
    y: (backBottom.y + backTop.y) / 2,
  });
  const frontMid = toSvg({
    x: (frontBottom.x + frontTop.x) / 2,
    y: (frontBottom.y + frontTop.y) / 2,
  });

  const handlePrint = () => window.print();

  return (
    <div className="bg-white shadow-sm rounded-xl p-4 sm:p-6">
      <h2 className="text-lg font-semibold text-amber-700 mb-4">
        Runkolankun kaavio
      </h2>

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${maxW} ${maxH}`}
          className="w-full max-w-full"
          role="img"
          aria-label="Runkolankun sivukuva lovituksineen"
        >
          {/* Tread surfaces (visual aid) */}
          {Array.from({ length: stepCount }, (_, i) => {
            const y = (i + 1) * actualRise;
            const x1 = i * actualRun;
            const x2 = (i + 1) * actualRun;
            const p1 = toSvg({ x: x1, y });
            const p2 = toSvg({ x: x2, y });
            return (
              <line
                key={`tread-${i}`}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke="#A67C52"
                strokeWidth={3}
                strokeLinecap="square"
              />
            );
          })}

          <path
            d={pathD}
            fill="#D4A472"
            stroke="#8B6914"
            strokeWidth={2}
            strokeLinejoin="miter"
          />

          {/* First riser height */}
          <line
            x1={firstRiserBase.x - dimOffset}
            y1={firstRiserBase.y}
            x2={firstRiserTop.x - dimOffset}
            y2={firstRiserTop.y}
            stroke="#5c4a1a"
            strokeWidth={1}
          />
          <line
            x1={firstRiserBase.x - dimOffset - 4}
            y1={firstRiserBase.y}
            x2={firstRiserBase.x - dimOffset + 4}
            y2={firstRiserBase.y}
            stroke="#5c4a1a"
            strokeWidth={1}
          />
          <line
            x1={firstRiserTop.x - dimOffset - 4}
            y1={firstRiserTop.y}
            x2={firstRiserTop.x - dimOffset + 4}
            y2={firstRiserTop.y}
            stroke="#5c4a1a"
            strokeWidth={1}
          />
          <text
            x={firstRiserBase.x - dimOffset - 6}
            y={(firstRiserBase.y + firstRiserTop.y) / 2 + 4}
            textAnchor="end"
            fontSize={11}
            fill="#5c4a1a"
          >
            {actualRise.toFixed(0)} mm
          </text>

          {/* First tread depth */}
          <line
            x1={firstRiserTop.x}
            y1={firstRiserTop.y - dimOffset}
            x2={firstTreadEnd.x}
            y2={firstTreadEnd.y - dimOffset}
            stroke="#5c4a1a"
            strokeWidth={1}
          />
          <text
            x={(firstRiserTop.x + firstTreadEnd.x) / 2}
            y={firstRiserTop.y - dimOffset - 4}
            textAnchor="middle"
            fontSize={11}
            fill="#5c4a1a"
          >
            {actualRun.toFixed(0)} mm
          </text>

          {/* Remaining depth at first notch (perpendicular to stringer axis) */}
          <line
            x1={firstTreadEnd.x + 8}
            y1={firstTreadEnd.y}
            x2={toSvg({
              x: actualRun - sinA * remainingDepth,
              y: actualRise + Math.cos(angleRad) * remainingDepth,
            }).x}
            y2={toSvg({
              x: actualRun - sinA * remainingDepth,
              y: actualRise + Math.cos(angleRad) * remainingDepth,
            }).y}
            stroke="#16a34a"
            strokeWidth={1.5}
            strokeDasharray="4 2"
          />
          <text
            x={firstTreadEnd.x + 20}
            y={firstTreadEnd.y - 4}
            fontSize={10}
            fill="#16a34a"
          >
            {remainingDepth.toFixed(0)} mm
          </text>

          {/* Total rise */}
          <line
            x1={toSvg(frontTop).x + dimOffset}
            y1={toSvg(frontTop).y}
            x2={toSvg(frontBottom).x + dimOffset}
            y2={groundY}
            stroke="#666"
            strokeWidth={1}
            strokeDasharray="3 3"
          />
          <text
            x={toSvg(frontTop).x + dimOffset + 6}
            y={(toSvg(frontTop).y + groundY) / 2}
            fontSize={10}
            fill="#666"
          >
            {totalRise.toFixed(0)} mm
          </text>

          {/* Total run along ground */}
          <line
            x1={toSvg(frontBottom).x}
            y1={groundY + 22}
            x2={toSvg(frontTop).x}
            y2={groundY + 22}
            stroke="#666"
            strokeWidth={1}
          />
          <text
            x={(toSvg(frontBottom).x + toSvg(frontTop).x) / 2}
            y={groundY + 36}
            textAnchor="middle"
            fontSize={11}
            fill="#444"
          >
            {totalRun.toFixed(0)} mm
          </text>

          {/* Stringer length along back edge */}
          <text
            x={(backMid.x + frontMid.x) / 2 + 10}
            y={(backMid.y + frontMid.y) / 2}
            fontSize={10}
            fill="#8B6914"
            transform={`rotate(${-angleDeg}, ${(backMid.x + frontMid.x) / 2 + 10}, ${(backMid.y + frontMid.y) / 2})`}
          >
            {stringerLength.toFixed(0)} mm
          </text>

          {/* Bottom cut angle */}
          <text
            x={toSvg(frontBottom).x + 12}
            y={toSvg(frontBottom).y - 8}
            fontSize={10}
            fill="#8B6914"
          >
            {results.bottomCutAngleDeg.toFixed(1)}°
          </text>

          {/* Top cut angle */}
          <text
            x={toSvg(frontTop).x - 44}
            y={toSvg(frontTop).y + 14}
            fontSize={10}
            fill="#8B6914"
          >
            {results.topCutAngleDeg.toFixed(1)}°
          </text>

          {/* Ground line */}
          <line
            x1={pad.left - 10}
            y1={groundY}
            x2={maxW - pad.right + 10}
            y2={groundY}
            stroke="#999"
            strokeWidth={1}
            strokeDasharray="6 4"
          />
          <text
            x={pad.left - 8}
            y={groundY + 14}
            fontSize={9}
            fill="#999"
          >
            Maa
          </text>
        </svg>
      </div>

      <p className="text-sm text-gray-500 mt-2">
        Lovet leikataan alareunasta: vaakasuora lovi = etenemä, pystysuora lovi =
        nousu. Tummat viivat = askelmatason paikat.
      </p>

      <button
        type="button"
        onClick={handlePrint}
        className="no-print mt-4 w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
      >
        Tulosta kaavio
      </button>
    </div>
  );
}
