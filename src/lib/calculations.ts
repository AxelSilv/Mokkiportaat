import type { StairInputs, StairResults } from '../types';

export function calculateStairs(inputs: StairInputs): StairResults | null {
  let angleDeg: number;
  let stringerLength: number;
  let totalRise: number;
  let totalRun: number;

  if (inputs.inputMode === 'angle-length') {
    angleDeg = inputs.angleDeg;
    stringerLength = inputs.stringerLength;
    const angleRad = (angleDeg * Math.PI) / 180;
    totalRise = stringerLength * Math.sin(angleRad);
    totalRun = stringerLength * Math.cos(angleRad);
  } else {
    totalRise = inputs.totalRise;
    totalRun = inputs.totalRun;
    angleDeg = (Math.atan2(totalRise, totalRun) * 180) / Math.PI;
    stringerLength = Math.sqrt(totalRise ** 2 + totalRun ** 2);
  }

  if (totalRise <= 0 || totalRun <= 0) return null;

  const stepCount = Math.round(totalRise / inputs.targetRise);
  if (stepCount < 1) return null;

  const actualRise = totalRise / stepCount;
  const actualRun = totalRun / stepCount;

  const notchHeight = actualRise;
  const notchWidth = actualRun;
  const notchAngleDeg = angleDeg;

  const angleRad = (angleDeg * Math.PI) / 180;
  const notchDepthPerp =
    actualRun * Math.sin(angleRad) + actualRise * Math.cos(angleRad);
  const remainingDepth = inputs.boardWidth - notchDepthPerp;

  let depthStatus: 'ok' | 'warning' | 'danger';
  if (remainingDepth >= 90) depthStatus = 'ok';
  else if (remainingDepth >= 60) depthStatus = 'warning';
  else depthStatus = 'danger';

  const requiredBlankLength = stringerLength + 80;

  return {
    angleDeg,
    stringerLength,
    totalRise,
    totalRun,
    stepCount,
    actualRise,
    actualRun,
    notchHeight,
    notchWidth,
    notchAngleDeg,
    notchDepthPerp,
    remainingDepth,
    bottomCutAngleDeg: angleDeg,
    topCutAngleDeg: angleDeg,
    requiredBlankLength,
    depthStatus,
  };
}

export interface ValidationMessage {
  field: string;
  message: string;
}

export function validateInputs(inputs: StairInputs): ValidationMessage[] {
  const messages: ValidationMessage[] = [];

  if (inputs.inputMode === 'angle-length') {
    if (inputs.angleDeg < 15 || inputs.angleDeg > 60) {
      messages.push({
        field: 'angleDeg',
        message: 'Kulman tulisi olla 15–60°',
      });
    }
    if (inputs.stringerLength < 500 || inputs.stringerLength > 10000) {
      messages.push({
        field: 'stringerLength',
        message: 'Rungon pituuden tulisi olla 500–10 000 mm',
      });
    }
  } else {
    if (inputs.totalRise < 200 || inputs.totalRise > 5000) {
      messages.push({
        field: 'totalRise',
        message: 'Korkeuden tulisi olla 200–5 000 mm',
      });
    }
    if (inputs.totalRun < 300 || inputs.totalRun > 8000) {
      messages.push({
        field: 'totalRun',
        message: 'Vaakamatkan tulisi olla 300–8 000 mm',
      });
    }
  }

  if (inputs.boardWidth < 100 || inputs.boardWidth > 400) {
    messages.push({
      field: 'boardWidth',
      message: 'Lankun leveyden tulisi olla 100–400 mm',
    });
  }

  if (inputs.targetRise < 150 || inputs.targetRise > 220) {
    messages.push({
      field: 'targetRise',
      message: 'Tavoite-nousun tulisi olla 150–220 mm',
    });
  }

  if (inputs.stairWidth < 600 || inputs.stairWidth > 3000) {
    messages.push({
      field: 'stairWidth',
      message: 'Portaiden leveyden tulisi olla 600–3 000 mm',
    });
  }

  return messages;
}
