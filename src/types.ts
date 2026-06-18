export interface StairInputs {
  inputMode: 'angle-length' | 'height-run';

  angleDeg: number;
  stringerLength: number;

  totalRise: number;
  totalRun: number;

  boardWidth: number;
  boardThickness: number;
  targetRise: number;
  stairWidth: number;
  treadThickness: number;
  treadBoardCount: number;
}

export interface StairResults {
  angleDeg: number;
  stringerLength: number;
  totalRise: number;
  totalRun: number;
  stepCount: number;
  actualRise: number;
  actualRun: number;
  notchHeight: number;
  notchWidth: number;
  notchAngleDeg: number;
  notchDepthPerp: number;
  remainingDepth: number;
  bottomCutAngleDeg: number;
  topCutAngleDeg: number;
  requiredBlankLength: number;
  depthStatus: 'ok' | 'warning' | 'danger';
}
