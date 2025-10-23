import React from 'react';
import {
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { SimulationResult } from '../types';

interface ChartsDisplayProps {
  data: SimulationResult;
}

const ChartsDisplay: React.FC<ChartsDisplayProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <p>Generating simulation data...</p>
      </div>
    );
  }

  // Downsample data for better performance on charts.
  // The default simulation generates 10,000 points which can be slow to render.
  const downsample = (data: SimulationResult, factor: number) => {
    if (data.length <= 2000) return data; // Don't downsample smaller datasets
    return data.filter((_, i) => i % factor === 0);
  };

  const plotData = downsample(data, 5);

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-semibold text-gray-200 mb-4">Time Series</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={plotData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
            <XAxis
              dataKey="time"
              stroke="#a0aec0"
              label={{
                value: 'Time',
                position: 'insideBottom',
                offset: -5,
                fill: '#a0aec0',
              }}
            />
            <YAxis
              stroke="#a0aec0"
              label={{
                value: 'Value',
                angle: -90,
                position: 'insideLeft',
                fill: '#a0aec0',
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#2d3748',
                border: '1px solid #4a5568',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="R"
              stroke="#e53e3e"
              dot={false}
              name="Romeo (R)"
            />
            <Line
              type="monotone"
              dataKey="J"
              stroke="#4299e1"
              dot={false}
              name="Juliet (J)"
            />
            <Line
              type="monotone"
              dataKey="P"
              stroke="#48bb78"
              dot={false}
              name="Passion (P)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div>
        <h3 className="text-xl font-semibold text-gray-200 mb-4">
          Phase Portrait (Romeo vs Juliet)
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
            <XAxis
              type="number"
              dataKey="R"
              name="Romeo (R)"
              stroke="#a0aec0"
              domain={['dataMin', 'dataMax']}
              label={{
                value: 'Romeo (R)',
                position: 'insideBottom',
                offset: -5,
                fill: '#a0aec0',
              }}
            />
            <YAxis
              type="number"
              dataKey="J"
              name="Juliet (J)"
              stroke="#a0aec0"
              domain={['dataMin', 'dataMax']}
              label={{
                value: 'Juliet (J)',
                angle: -90,
                position: 'insideLeft',
                fill: '#a0aec0',
              }}
            />
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{
                backgroundColor: '#2d3748',
                border: '1px solid #4a5568',
              }}
            />
            <Scatter
              name="R vs J"
              data={plotData}
              fill="#c084fc"
              shape="circle"
              line={{ stroke: '#a855f7', strokeWidth: 1 }}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div>
        <h3 className="text-xl font-semibold text-gray-200 mb-4">
          Phase Portrait (Romeo vs Passion)
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
            <XAxis
              type="number"
              dataKey="R"
              name="Romeo (R)"
              stroke="#a0aec0"
              domain={['dataMin', 'dataMax']}
              label={{
                value: 'Romeo (R)',
                position: 'insideBottom',
                offset: -5,
                fill: '#a0aec0',
              }}
            />
            <YAxis
              type="number"
              dataKey="P"
              name="Passion (P)"
              stroke="#a0aec0"
              domain={['dataMin', 'dataMax']}
              label={{
                value: 'Passion (P)',
                angle: -90,
                position: 'insideLeft',
                fill: '#a0aec0',
              }}
            />
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{
                backgroundColor: '#2d3748',
                border: '1px solid #4a5568',
              }}
            />
            <Scatter
              name="R vs P"
              data={plotData}
              fill="#f87171"
              shape="circle"
              line={{ stroke: '#ef4444', strokeWidth: 1 }}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartsDisplay;
