import React from 'react';

interface DonutChartProps {
  data: { label: string; value: number; color: string }[];
  size?: number;
}

const DonutChart: React.FC<DonutChartProps> = ({ data, size = 160 }) => {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  let cumulative = 0;

  const getArc = (value: number) => {
    const start = (cumulative / total) * 2 * Math.PI;
    cumulative += value;
    const end = (cumulative / total) * 2 * Math.PI;
    const largeArc = end - start > Math.PI ? 1 : 0;
    const x1 = size / 2 + (size / 2 - 16) * Math.cos(start - Math.PI / 2);
    const y1 = size / 2 + (size / 2 - 16) * Math.sin(start - Math.PI / 2);
    const x2 = size / 2 + (size / 2 - 16) * Math.cos(end - Math.PI / 2);
    const y2 = size / 2 + (size / 2 - 16) * Math.sin(end - Math.PI / 2);
    return `M${size / 2},${size / 2} L${x1},${y1} A${size / 2 - 16},${size / 2 - 16} 0 ${largeArc} 1 ${x2},${y2} Z`;
  };

  cumulative = 0;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {data.map((d, i) => {
        const path = getArc(d.value);
        return <path key={i} d={path} fill={d.color} stroke="#fff" strokeWidth={2} />;
      })}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={size / 2 - 32}
        fill="#fff"
      />
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="1.25rem"
        fontWeight="bold"
        fill="#334155"
      >
        {total}
      </text>
    </svg>
  );
};

export default DonutChart;
