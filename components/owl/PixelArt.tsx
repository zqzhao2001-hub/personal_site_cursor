"use client";

export type Palette = Record<string, string>;

export function PixelArt({
  grid,
  palette,
  scale = 12,
  className,
}: {
  grid: string[];
  palette: Palette;
  scale?: number;
  className?: string;
}) {
  const rows = grid.length;
  const cols = Math.max(...grid.map((r) => r.length));
  const rects: JSX.Element[] = [];

  for (let y = 0; y < rows; y++) {
    const line = grid[y];
    for (let x = 0; x < line.length; x++) {
      const ch = line[x];
      if (ch === "." || ch === " ") continue;
      const color = palette[ch];
      if (!color) continue;
      rects.push(
        <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={color} />
      );
    }
  }

  return (
    <svg
      width={cols * scale}
      height={rows * scale}
      viewBox={`0 0 ${cols} ${rows}`}
      className={className}
      shapeRendering="crispEdges"
    >
      {rects}
    </svg>
  );
}
