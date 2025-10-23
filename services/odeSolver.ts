import { ModelParameters, InitialConditions, TimeSettings, SimulationResult } from '../types';

// The 3D Lorenz 'Love' equations
const lorenzLoveModel = (
  y: [number, number, number],
  params: ModelParameters
): [number, number, number] => {
  const [R, J, P] = y;
  const { sigma, rho, beta } = params;

  const dR_dt = sigma * (J - R);       // Romeo's feelings
  const dJ_dt = R * (rho - P) - J;     // Juliet's feelings
  const dP_dt = R * J - beta * P;      // Passion

  return [dR_dt, dJ_dt, dP_dt];
};

// 4th Order Runge-Kutta solver
export const solveOde = (
  initialConditions: InitialConditions,
  params: ModelParameters,
  timeSettings: TimeSettings
): SimulationResult => {
  const { t0, tMax, dt } = timeSettings;
  let t = t0;
  let y: [number, number, number] = [initialConditions.R, initialConditions.J, initialConditions.P];

  const results: SimulationResult = [{
    time: t,
    R: y[0],
    J: y[1],
    P: y[2],
  }];

  const numSteps = Math.floor((tMax - t0) / dt);
  for (let i = 0; i < numSteps; i++) {
    const [R, J, P] = y;

    const k1 = lorenzLoveModel(y, params);
    const k2 = lorenzLoveModel([R + 0.5 * dt * k1[0], J + 0.5 * dt * k1[1], P + 0.5 * dt * k1[2]], params);
    const k3 = lorenzLoveModel([R + 0.5 * dt * k2[0], J + 0.5 * dt * k2[1], P + 0.5 * dt * k2[2]], params);
    const k4 = lorenzLoveModel([R + dt * k3[0], J + dt * k3[1], P + dt * k3[2]], params);

    const nextR = R + (dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
    const nextJ = J + (dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
    const nextP = P + (dt / 6) * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]);
    
    y = [nextR, nextJ, nextP];
    t += dt;

    results.push({
      time: t,
      R: y[0],
      J: y[1],
      P: y[2],
    });
  }

  return results;
};
