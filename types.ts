export interface ModelParameters {
  sigma: number;
  rho: number;
  beta: number;
}

export interface InitialConditions {
  R: number;
  J: number;
  P: number;
}

export interface TimeSettings {
  t0: number;
  tMax: number;
  dt: number;
}

export interface SimulationPoint {
  time: number;
  R: number;
  J: number;
  P: number;
}

export type SimulationResult = SimulationPoint[];

export interface BifurcationPoint {
    parameter: number;
    value: number;
}

export type BifurcationData = BifurcationPoint[];

export interface Preset {
  name: string;
  params: ModelParameters;
}
