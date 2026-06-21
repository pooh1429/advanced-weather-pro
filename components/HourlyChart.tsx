// components/HourlyChart.tsx
"use client";

interface HourlyChartProps {
  hourlyData: {
    times: string[];
    temperatures: number[];
    weatherCodes: number[];
    precipitationProbabilities: number[];
  };
}

export default function HourlyChart({ hourlyData }: HourlyChartProps) {
  const pointsToDisplay = 12;
  const temps = hourlyData.temperatures.slice(0, pointsToDisplay);
  const times = hourlyData.times.slice(0, pointsToDisplay);

  const minTemp = Math.min(...temps) - 2;
  const maxTemp = Math.max(...temps) + 2;
  const tempRange = maxTemp - minTemp || 1;

  const width = 600;
  const height = 160;
  const paddingX = 40;
  const paddingY = 30;

  const points = temps.map((temp, index) => {
    const x = paddingX + (index * (width - paddingX * 2)) / (pointsToDisplay - 1);
    const y = height - paddingY - ((temp - minTemp) * (height - paddingY * 2)) / tempRange;
    return { x, y, temp, time: times[index] };
  });

  const linePath = points.reduce(
    (acc, p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`),
    ""
  );

  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - paddingY} L ${points[0].x} ${height - paddingY} Z`;

  return (
    <div className="w-full rounded-3xl bg-white/5 p-6 border border-white/10 backdrop-blur-xl shadow-2xl">
      <h3 className="text-sm font-bold uppercase tracking-widest text-indigo-400 mb-4">
        12-Hour Chronological Temperature Trend
      </h3>
      <div className="overflow-x-auto">
        <div className="min-w-[600px] h-[160px] relative">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgb(99, 102, 241)" stopOpacity="0.25" />
                <stop offset="100%" stopColor="rgb(99, 102, 241)" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <path d={areaPath} fill="url(#chartGradient)" />
            <path d={linePath} fill="none" stroke="rgb(129, 140, 248)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

            {points.map((p, i) => {
              const formattedTime = new Date(p.time).toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
              });

              return (
                <g key={i} className="group cursor-pointer">
                  <circle cx={p.x} cy={p.y} r="5" fill="rgb(255, 255, 255)" stroke="rgb(99, 102, 241)" strokeWidth="2" />
                  <text x={p.x} y={p.y - 12} textAnchor="middle" className="text-[11px] font-bold fill-indigo-200">
                    {Math.round(p.temp)}°
                  </text>
                  <text x={p.x} y={height - 8} textAnchor="middle" className="text-[10px] fill-slate-400 font-medium">
                    {formattedTime.replace(":00", "")}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}