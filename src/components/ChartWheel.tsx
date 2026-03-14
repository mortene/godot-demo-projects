import { TRUE_SIDEREAL_SEGMENTS } from "@/data/trueSiderealBoundaries";
import { normalize360 } from "@/lib/trueSidereal";
import type { ChartResult } from "@/lib/types";

type Props = {
  chart: ChartResult;
};

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const diff = (endAngle - startAngle + 360) % 360;
  const largeArcFlag = diff > 180 ? 1 : 0;

  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
}

export function ChartWheel({ chart }: Props) {
  const size = 560;
  const cx = size / 2;
  const cy = size / 2;
  const outerR = 240;
  const innerR = 180;
  const planetR = 155;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={cx} cy={cy} r={outerR} fill="none" stroke="currentColor" />
      <circle cx={cx} cy={cy} r={innerR} fill="none" stroke="currentColor" />

      {TRUE_SIDEREAL_SEGMENTS.map((seg) => {
        const start = normalize360(seg.startDeg);
        const end = normalize360(seg.endDeg);
        const path = describeArc(cx, cy, outerR, start, end);

        const mid =
          start <= end
            ? (start + end) / 2
            : normalize360(start + (360 - start + end) / 2);

        const labelPoint = polarToCartesian(cx, cy, 210, mid);

        const dividerOuter = polarToCartesian(cx, cy, outerR, start);
        const dividerInner = polarToCartesian(cx, cy, innerR, start);

        return (
          <g key={seg.key}>
            <path d={path} fill="none" stroke="currentColor" strokeWidth={2} />
            <line
              x1={dividerInner.x}
              y1={dividerInner.y}
              x2={dividerOuter.x}
              y2={dividerOuter.y}
              stroke="currentColor"
            />
            <text
              x={labelPoint.x}
              y={labelPoint.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="16"
            >
              {seg.glyph ?? seg.label}
            </text>
          </g>
        );
      })}

      {chart.bodies.map((body) => {
        const point = polarToCartesian(cx, cy, planetR, body.longitude);
        return (
          <g key={body.key}>
            <circle cx={point.x} cy={point.y} r={4} />
            <text x={point.x + 8} y={point.y} fontSize="12">
              {body.key}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
