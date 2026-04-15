import React from 'react';

interface BarChartProps {
  data: { label: string; value: number; color: string }[];
  height?: number;
}

const BarChart: React.FC<BarChartProps> = ({ data, height = 160 }) => {
  const max = Math.max(...data.map(d => d.value), 1);
  return (
    <div className="flex items-end h-full w-full gap-3" style={{ height }}>
      {data.map((d, i) => (
        <div key={i} className="flex flex-col items-center flex-1">
          <div
            className="rounded-t-lg"
            style={{
              height: `${(d.value / max) * (height - 32)}px`,
              width: '32px',
              background: d.color,
              transition: 'height 0.3s',
            }}
          />
          <span className="mt-2 text-xs text-slate-500 font-medium">{d.label}</span>
        </div>
      ))}
    </div>
  );
};

export default BarChart;
