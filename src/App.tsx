import { useMemo, useState } from 'react';
import InputPanel from './components/InputPanel';
import ResultsPanel from './components/ResultsPanel';
import NotchDetails from './components/NotchDetails';
import StringerDiagram from './components/StringerDiagram';
import MaterialList from './components/MaterialList';
import { calculateStairs } from './lib/calculations';
import type { StairInputs } from './types';

const defaultInputs: StairInputs = {
  inputMode: 'angle-length',
  angleDeg: 35,
  stringerLength: 3000,
  totalRise: 1200,
  totalRun: 1700,
  boardWidth: 225,
  boardThickness: 50,
  targetRise: 175,
  stairWidth: 1200,
  treadThickness: 28,
  treadBoardCount: 2,
};

function App() {
  const [inputs, setInputs] = useState<StairInputs>(defaultInputs);

  const results = useMemo(() => calculateStairs(inputs), [inputs]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="no-print bg-amber-700 text-white p-4">
        <h1 className="text-2xl font-bold">Mökkiportaat Laskuri</h1>
        <p className="text-amber-200 text-sm">Ulkoportaiden rungon mitoitus</p>
      </header>

      <main className="max-w-2xl mx-auto p-4 space-y-4">
        <InputPanel inputs={inputs} onChange={setInputs} />
        {results ? (
          <>
            <ResultsPanel results={results} />
            <NotchDetails results={results} />
            <StringerDiagram inputs={inputs} results={results} />
            <MaterialList inputs={inputs} results={results} />
          </>
        ) : (
          <div className="bg-white shadow-sm rounded-xl p-6 text-center text-gray-500">
            Tarkista syötteet — laskentaa ei voitu suorittaa.
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
