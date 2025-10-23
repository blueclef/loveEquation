import { ModelParameters, InitialConditions, TimeSettings, Preset } from './types';

export const INITIAL_PARAMETERS: ModelParameters = {
  sigma: 10,
  rho: 28,
  beta: 8 / 3,
};

export const INITIAL_CONDITIONS: InitialConditions = {
  R: 1,
  J: 1,
  P: 1,
};

export const TIME_SETTINGS: TimeSettings = {
  t0: 0,
  tMax: 100,
  dt: 0.01,
};

export const PARAMETER_RANGES = {
    sigma: { min: 1, max: 30, step: 0.1 },
    rho: { min: 1, max: 100, step: 0.1 },
    beta: { min: 0.1, max: 5, step: 0.01 },
};

export const PRESETS: Preset[] = [
  {
    name: "Stable Point",
    params: { sigma: 10, rho: 0.5, beta: 8 / 3 },
  },
  {
    name: "Limit Cycle",
    params: { sigma: 10, rho: 99.96, beta: 8/3 },
  },
  {
    name: "Weak Chaos",
    params: { sigma: 10, rho: 24, beta: 8 / 3 },
  },
  {
    name: "Strong Chaos",
    params: { sigma: 10, rho: 28, beta: 8 / 3 },
  },
];
