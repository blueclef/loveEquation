import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import ModelExplanation from './components/ModelExplanation';
import ParameterControls from './components/ParameterControls';
import ChartsDisplay from './components/ChartsDisplay';
import BifurcationDiagram from './components/BifurcationDiagram';
import { ModelParameters, SimulationResult, Preset } from './types';
import { INITIAL_PARAMETERS, INITIAL_CONDITIONS, TIME_SETTINGS, PRESETS } from './constants';
import { solveOde } from './services/odeSolver';

const App: React.FC = () => {
  const [parameters, setParameters] = useState<ModelParameters>(INITIAL_PARAMETERS);
  const [simulationData, setSimulationData] = useState<SimulationResult>([]);
  
  const runSimulation = useCallback((params: ModelParameters) => {
    const data = solveOde(INITIAL_CONDITIONS, params, TIME_SETTINGS);
    setSimulationData(data);
  }, []);

  useEffect(() => {
    runSimulation(parameters);
  }, [parameters, runSimulation]);

  const handleParameterChange = (param: keyof ModelParameters, value: number) => {
    setParameters(prevParams => ({
      ...prevParams,
      [param]: value,
    }));
  };

  const handlePresetSelect = (preset: Preset) => {
    setParameters(preset.params);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
      <Header />
      <main className="space-y-8">
        <ModelExplanation />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-1 bg-gray-800 p-6 rounded-lg shadow-lg">
            <ParameterControls
              parameters={parameters}
              presets={PRESETS}
              onParameterChange={handleParameterChange}
              onPresetSelect={handlePresetSelect}
            />
          </div>
          <div className="lg:col-span-2 bg-gray-800 p-6 rounded-lg shadow-lg">
            <ChartsDisplay data={simulationData} />
          </div>
        </div>
        <BifurcationDiagram baseParameters={parameters} />
      </main>
    </div>
  );
};

export default App;
