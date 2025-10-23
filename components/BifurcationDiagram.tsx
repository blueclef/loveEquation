import React, { useState, useCallback } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ModelParameters, BifurcationData } from '../types';
import { solveOde } from '../services/odeSolver';
import { INITIAL_CONDITIONS, TIME_SETTINGS, PARAMETER_RANGES } from '../constants';

interface BifurcationDiagramProps {
  baseParameters: ModelParameters;
}

const BifurcationDiagram: React.FC<BifurcationDiagramProps> = ({ baseParameters }) => {
  const [data, setData] = useState<BifurcationData>([]);
  const [isLoading, setIsLoading] = useState(false);

  const calculateBifurcation = useCallback(() => {
    setIsLoading(true);
    // Use a timeout to prevent the UI from freezing during calculation
    setTimeout(() => {
      const bifurcationData: BifurcationData = [];
      const paramToVary = 'rho';
      const start = 1;
      const end = PARAMETER_RANGES.rho.max;
      const steps = 150;

      for (let i = 0; i <= steps; i++) {
        const paramValue = start + (i * (end - start)) / steps;
        const currentParams = { ...baseParameters, [paramToVary]: paramValue };

        const simulationResult = solveOde(
          INITIAL_CONDITIONS,
          currentParams,
          {...TIME_SETTINGS, tMax: 200} // Longer simulation for steady state
        );

        // Discard the initial transient part of the simulation
        const transientCutoff = Math.floor(simulationResult.length * 0.5);
        const steadyStateData = simulationResult.slice(transientCutoff);

        // Find local maxima of the 'R' variable
        for (let j = 1; j < steadyStateData.length - 1; j++) {
          if (
            steadyStateData[j].R > steadyStateData[j - 1].R &&
            steadyStateData[j].R > steadyStateData[j + 1].R
          ) {
            bifurcationData.push({
              parameter: paramValue,
              value: steadyStateData[j].R,
            });
          }
        }
      }
      setData(bifurcationData);
      setIsLoading(false);
    }, 0);
  }, [baseParameters]);

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <h3 className="text-xl font-semibold text-gray-200">Bifurcation Diagram (varying Rho)</h3>
      <p className="text-gray-400 mt-2">
        This diagram shows how the system's long-term behavior (local maxima of Romeo's feelings)
        changes as the 'ρ' parameter is varied. Observe the transition from stability to chaos.
      </p>
      <button 
        onClick={calculateBifurcation} 
        disabled={isLoading}
        className="mt-4 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:bg-gray-500 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Calculating...' : 'Generate Bifurcation Diagram'}
      </button>
      <div style={{ width: '100%', height: '400px', marginTop: '20px' }}>
        {isLoading ? <p className="text-center text-gray-400">Loading chart data...</p> : (data.length > 0 ? (
          <ResponsiveContainer>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
              <XAxis 
                type="number" 
                dataKey="parameter" 
                name="rho" 
                unit="" 
                domain={[PARAMETER_RANGES.rho.min, PARAMETER_RANGES.rho.max]} 
                label={{ value: 'Rho (ρ)', position: 'insideBottom', offset: -5, fill: '#a0aec0' }}
                stroke="#a0aec0"
              />
              <YAxis 
                type="number" 
                dataKey="value" 
                name="Romeo Maxima" 
                unit="" 
                label={{ value: 'Romeo Maxima (R)', angle: -90, position: 'insideLeft', fill: '#a0aec0' }}
                stroke="#a0aec0"
              />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: '#2d3748', border: '1px solid #4a5568' }}/>
              <Scatter name="Bifurcation" data={data} fill="#8884d8" shape="circle" />
            </ScatterChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            <p>Click the button to generate the diagram. This may take a moment.</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BifurcationDiagram;
