
import React from 'react';

interface GaugeChartProps {
  score: number;
  label: string;
}

const GaugeChart: React.FC<GaugeChartProps> = ({ score, label }) => {
  const radius = 90;
  const strokeWidth = 10;
  const normalizedRadius = radius - strokeWidth * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const arcPercentage = 0.75;
  const totalArcLength = circumference * arcPercentage;

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg
        height={radius * 2}
        width={radius * 2}
        className="transform -rotate-[225deg]"
      >
        {/* Background Arc */}
        <circle
          stroke="#f1f5f9"
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeDasharray={`${totalArcLength} ${circumference}`}
          style={{ strokeLinecap: 'round' }}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        {/* Score Arc */}
        <circle
          stroke="#0f172a"
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeDasharray={`${totalArcLength} ${circumference}`}
          style={{ 
            strokeDashoffset: circumference - (score / 100) * totalArcLength,
            strokeLinecap: 'round',
            transition: 'stroke-dashoffset 1.5s cubic-bezier(0.65, 0, 0.35, 1)'
          }}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center mt-2">
        <span className="text-5xl font-extrabold text-slate-900 tracking-tighter">{score}</span>
        <div className="mt-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
          {label}
        </div>
      </div>
    </div>
  );
};

export default GaugeChart;
