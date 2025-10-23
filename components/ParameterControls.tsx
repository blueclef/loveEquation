import React from 'react';
import { ModelParameters, Preset } from '../types';
import { PARAMETER_RANGES } from '../constants';

interface ParameterControlsProps {
  parameters: ModelParameters;
  presets: Preset[];
  onParameterChange: (param: keyof ModelParameters, value: number) => void;
  onPresetSelect: (preset: Preset) => void;
}

const ParameterControls: React.FC<ParameterControlsProps> = ({ parameters, presets, onParameterChange, onPresetSelect }) => {
  const parameterLabels: Record<keyof ModelParameters, string> = {
      sigma: "σ (Sigma)",
      rho: "ρ (Rho)",
      beta: "β (Beta)"
  }

  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="preset-select" className="block mb-2 text-sm font-medium text-gray-300">Presets</label>
        <select
          id="preset-select"
          onChange={(e) => {
            const selectedPreset = presets.find(p => p.name === e.target.value);
            if (selectedPreset) {
              onPresetSelect(selectedPreset);
            }
          }}
          value={presets.find(p => JSON.stringify(p.params) === JSON.stringify(parameters))?.name || 'custom'}
          className="bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5"
        >
          <option value="custom" disabled>-- Select a Preset --</option>
          {presets.map(preset => (
            <option key={preset.name} value={preset.name}>{preset.name}</option>
          ))}
        </select>
      </div>
      
      <h3 className="text-xl font-semibold border-b border-gray-600 pb-2">Model Parameters</h3>
      
      {/* FIX: Use Object.keys for type-safe iteration. Object.entries returns `[string, unknown]` which causes a type error when trying to call .toFixed() on the `value`. */}
      {(Object.keys(parameters) as Array<keyof ModelParameters>).map((paramKey) => {
        const value = parameters[paramKey];
        const range = PARAMETER_RANGES[paramKey];
        return (
          <div key={paramKey}>
            <label htmlFor={paramKey} className="block mb-2 text-sm font-medium text-gray-300">
              {parameterLabels[paramKey]}
            </label>
            <div className="flex items-center space-x-4">
              <input
                type="range"
                id={paramKey}
                name={paramKey}
                min={range.min}
                max={range.max}
                step={range.step}
                value={value}
                onChange={(e) => onParameterChange(paramKey, parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
              />
              <span className="text-gray-300 font-mono w-16 text-right">{value.toFixed(2)}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ParameterControls;
