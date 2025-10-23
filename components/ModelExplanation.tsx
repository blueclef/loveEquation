import React from 'react';

const ModelExplanation: React.FC = () => {
  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg text-gray-300">
      <h2 className="text-2xl font-bold text-red-400 mb-4">The Lorenz "Love Equation" Model</h2>
      <p>
        This model adapts the famous Lorenz system, a set of chaotic differential equations, to represent the complex and unpredictable dynamics of a romantic relationship. It introduces a third variable, "Passion," creating a 3D system that can produce a "strange attractor," famously known as the butterfly effect.
      </p>
      <h3 className="text-xl font-semibold mt-4 mb-2 text-red-300">Equations:</h3>
      <div className="p-4 bg-gray-900 rounded-md font-mono text-sm">
        <p><code>dR/dt = σ * (J - R)</code> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; (Romeo's feelings change)</p>
        <p><code>dJ/dt = R * (ρ - P) - J</code> &nbsp; (Juliet's feelings change)</p>
        <p><code>dP/dt = R * J - β * P</code> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; (Passion changes)</p>
      </div>
      <ul className="mt-4 space-y-2 list-disc list-inside">
        <li><b>R, J, P</b>: The current state of Romeo's feelings, Juliet's feelings, and their shared Passion.</li>
        <li><b>t</b>: Represents time.</li>
        <li><b>σ (sigma)</b>: How much Romeo is influenced by Juliet.</li>
        <li><b>ρ (rho)</b>: How much Passion influences Juliet's feelings. This is a critical parameter for chaos.</li>
        <li><b>β (beta)</b>: The rate at which Passion fades on its own.</li>
      </ul>
    </div>
  );
};

export default ModelExplanation;
