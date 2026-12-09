import { useId, useMemo } from "react";
import type { PcaResults, Point2D } from "@/lib/pca-math";

export interface PcaScatterCanvasProps {
  pca: PcaResults;
  selectedPointId: number | null;
  onSelectPoint: (id: number | null) => void;
  stageId: number;
  showCentered?: boolean;
  showMean?: boolean;
  showEigenvectors?: boolean;
  showPrincipalAxes?: boolean;
  vectorScaleMode?: "std" | "unit";
  projectionTarget?: "pc1" | "pc2" | "both" | "none";
  selectedComponentsCount?: 1 | 2;
  showResidualLines?: boolean;
}

export function PcaScatterCanvas({
  pca,
  selectedPointId,
  onSelectPoint,
  stageId,
  showCentered = false,
  showMean = true,
  showEigenvectors = true,
  showPrincipalAxes = true,
  vectorScaleMode = "std",
  projectionTarget = "pc1",
  selectedComponentsCount = 1,
  showResidualLines = true,
}: PcaScatterCanvasProps) {
  const markerId1 = useId();
  const markerId2 = useId();

  // Determine viewport bounds in data coordinates
  const bounds = useMemo(() => {
    let minX = -1.5;
    let maxX = 8.5;
    let minY = -1.5;
    let maxY = 8.5;

    const allPoints: Point2D[] = [
      ...pca.rawPoints,
      ...pca.centeredPoints,
      { id: 0, x: pca.mean.x, y: pca.mean.y },
      { id: -1, x: 0, y: 0 },
    ];

    for (const p of allPoints) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }

    const padX = Math.max(1.0, (maxX - minX) * 0.12);
    const padY = Math.max(1.0, (maxY - minY) * 0.12);

    return {
      minX: minX - padX,
      maxX: maxX + padX,
      minY: minY - padY,
      maxY: maxY + padY,
    };
  }, [pca]);

  const width = 640;
  const height = 540;
  const padding = 45;

  // Coordinate transforms (data coords -> SVG screen pixels)
  const toSvgX = (x: number) => {
    const ratio = (x - bounds.minX) / (bounds.maxX - bounds.minX);
    return padding + ratio * (width - 2 * padding);
  };

  const toSvgY = (y: number) => {
    // Invert Y for Cartesian coordinates
    const ratio = (y - bounds.minY) / (bounds.maxY - bounds.minY);
    return height - padding - ratio * (height - 2 * padding);
  };

  // Grid tick marks
  const ticksX = useMemo(() => {
    const step = bounds.maxX - bounds.minX > 10 ? 2 : 1;
    const ticks: number[] = [];
    const start = Math.ceil(bounds.minX / step) * step;
    for (let x = start; x <= bounds.maxX; x += step) {
      ticks.push(Number(x.toFixed(2)));
    }
    return ticks;
  }, [bounds]);

  const ticksY = useMemo(() => {
    const step = bounds.maxY - bounds.minY > 10 ? 2 : 1;
    const ticks: number[] = [];
    const start = Math.ceil(bounds.minY / step) * step;
    for (let y = start; y <= bounds.maxY; y += step) {
      ticks.push(Number(y.toFixed(2)));
    }
    return ticks;
  }, [bounds]);

  // Center anchor for eigenvectors and principal axes
  const isCenteredStage = stageId >= 2 && (showCentered || stageId >= 3);
  const anchorX = isCenteredStage ? 0 : pca.mean.x;
  const anchorY = isCenteredStage ? 0 : pca.mean.y;
  const anchorSvgX = toSvgX(anchorX);
  const anchorSvgY = toSvgY(anchorY);

  // Eigenvectors scaling
  const [v1, v2] = pca.eigenvectors;
  const [l1, l2] = pca.eigenvalues;
  const scale1 = vectorScaleMode === "std" ? Math.max(0.6, Math.sqrt(l1) * 1.5) : 1.8;
  const scale2 = vectorScaleMode === "std" ? Math.max(0.4, Math.sqrt(l2) * 1.5) : 1.8;

  // End points of eigenvectors
  const v1EndX = anchorX + v1.x * scale1;
  const v1EndY = anchorY + v1.y * scale1;
  const v2EndX = anchorX + v2.x * scale2;
  const v2EndY = anchorY + v2.y * scale2;

  // Selected point details
  const selectedPoint = pca.projectedPoints.find((p) => p.id === selectedPointId);

  return (
    <div className="relative w-full select-none overflow-hidden rounded-xl border border-border bg-card p-2 sm:p-4 shadow-xs">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full touch-none"
        role="img"
        aria-label="Interactive PCA 2D scatter plot visualization"
        onClick={() => onSelectPoint(null)}
      >
        <defs>
          {/* Arrowhead marker for PC1 */}
          <marker
            id={markerId1}
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--color-interactive)" />
          </marker>
          {/* Arrowhead marker for PC2 */}
          <marker
            id={markerId2}
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--color-highlight)" />
          </marker>
        </defs>

        {/* Background Grid */}
        <g aria-hidden="true" className="opacity-40">
          {ticksX.map((tx) => (
            <line
              key={`gx-${tx}`}
              x1={toSvgX(tx)}
              y1={padding}
              x2={toSvgX(tx)}
              y2={height - padding}
              stroke="var(--color-border)"
              strokeDasharray="2,3"
              strokeWidth="1"
            />
          ))}
          {ticksY.map((ty) => (
            <line
              key={`gy-${ty}`}
              x1={padding}
              y1={toSvgY(ty)}
              x2={width - padding}
              y2={toSvgY(ty)}
              stroke="var(--color-border)"
              strokeDasharray="2,3"
              strokeWidth="1"
            />
          ))}
        </g>

        {/* Primary Axes (X = 0 and Y = 0) */}
        <line
          x1={padding}
          y1={toSvgY(0)}
          x2={width - padding}
          y2={toSvgY(0)}
          stroke="var(--color-foreground)"
          strokeOpacity={0.35}
          strokeWidth="1.5"
        />
        <line
          x1={toSvgX(0)}
          y1={padding}
          x2={toSvgX(0)}
          y2={height - padding}
          stroke="var(--color-foreground)"
          strokeOpacity={0.35}
          strokeWidth="1.5"
        />

        {/* Axis Ticks and Labels */}
        <g className="font-mono text-[10px] fill-muted-foreground select-none">
          {ticksX.map((tx) => (
            <text key={`tx-${tx}`} x={toSvgX(tx)} y={height - padding + 16} textAnchor="middle">
              {tx}
            </text>
          ))}
          {ticksY.map((ty) => (
            <text key={`ty-${ty}`} x={padding - 10} y={toSvgY(ty) + 4} textAnchor="end">
              {ty}
            </text>
          ))}
          <text
            x={width - padding}
            y={height - padding + 28}
            textAnchor="end"
            className="font-sans font-medium text-[11px] fill-foreground/80"
          >
            Feature X₁ {isCenteredStage ? "(centered)" : ""}
          </text>
          <text
            x={padding}
            y={padding - 14}
            textAnchor="start"
            className="font-sans font-medium text-[11px] fill-foreground/80"
          >
            Feature X₂ {isCenteredStage ? "(centered)" : ""}
          </text>
        </g>

        {/* Origin (0, 0) marker */}
        <circle cx={toSvgX(0)} cy={toSvgY(0)} r="3" fill="var(--color-foreground)" opacity="0.6" />
        <text
          x={toSvgX(0) + 6}
          y={toSvgY(0) + 14}
          className="font-mono text-[9px] fill-muted-foreground"
        >
          (0,0)
        </text>

        {/* Stage 2 Translation Vectors (from raw point to centered point) */}
        {stageId === 2 && !showCentered && (
          <g opacity="0.35">
            {pca.rawPoints.map((p, i) => (
              <line
                key={`trans-${p.id}`}
                x1={toSvgX(p.x)}
                y1={toSvgY(p.y)}
                x2={toSvgX(pca.centeredPoints[i]!.x)}
                y2={toSvgY(pca.centeredPoints[i]!.y)}
                stroke="var(--color-interactive)"
                strokeDasharray="2,2"
                strokeWidth="1"
              />
            ))}
          </g>
        )}

        {/* Principal Component Axis Lines (Extended across viewport) */}
        {showPrincipalAxes && stageId >= 4 && (
          <g aria-label="Principal axes lines">
            {/* PC1 Line */}
            <line
              x1={toSvgX(anchorX - v1.x * 12)}
              y1={toSvgY(anchorY - v1.y * 12)}
              x2={toSvgX(anchorX + v1.x * 12)}
              y2={toSvgY(anchorY + v1.y * 12)}
              stroke="var(--color-interactive)"
              strokeOpacity="0.45"
              strokeDasharray="4,4"
              strokeWidth="1.5"
            />
            {/* PC2 Line */}
            <line
              x1={toSvgX(anchorX - v2.x * 12)}
              y1={toSvgY(anchorY - v2.y * 12)}
              x2={toSvgX(anchorX + v2.x * 12)}
              y2={toSvgY(anchorY + v2.y * 12)}
              stroke="var(--color-highlight)"
              strokeOpacity="0.45"
              strokeDasharray="4,4"
              strokeWidth="1.5"
            />
          </g>
        )}

        {/* Stage 6: Projection Lines (dropping onto PC1 or PC2) */}
        {stageId === 6 && (
          <g aria-label="Orthogonal projection lines">
            {pca.projectedPoints.map((p) => {
              const originX = isCenteredStage ? p.centeredX : p.rawX;
              const originY = isCenteredStage ? p.centeredY : p.rawY;
              const targetX = isCenteredStage ? p.score1 * v1.x : p.proj1X;
              const targetY = isCenteredStage ? p.score1 * v1.y : p.proj1Y;

              return (
                <g key={`proj-${p.id}`}>
                  {(projectionTarget === "pc1" || projectionTarget === "both") && (
                    <>
                      <line
                        x1={toSvgX(originX)}
                        y1={toSvgY(originY)}
                        x2={toSvgX(targetX)}
                        y2={toSvgY(targetY)}
                        stroke="var(--color-interactive)"
                        strokeWidth="1.2"
                        strokeDasharray="2,2"
                        opacity={selectedPointId === p.id ? 0.9 : 0.4}
                      />
                      <circle
                        cx={toSvgX(targetX)}
                        cy={toSvgY(targetY)}
                        r={selectedPointId === p.id ? "5" : "3.5"}
                        fill="var(--color-interactive)"
                        opacity="0.85"
                      />
                    </>
                  )}
                  {(projectionTarget === "pc2" || projectionTarget === "both") && (
                    <>
                      <line
                        x1={toSvgX(originX)}
                        y1={toSvgY(originY)}
                        x2={toSvgX(isCenteredStage ? p.score2 * v2.x : p.proj2X)}
                        y2={toSvgY(isCenteredStage ? p.score2 * v2.y : p.proj2Y)}
                        stroke="var(--color-highlight)"
                        strokeWidth="1.2"
                        strokeDasharray="2,2"
                        opacity={selectedPointId === p.id ? 0.9 : 0.4}
                      />
                      <circle
                        cx={toSvgX(isCenteredStage ? p.score2 * v2.x : p.proj2X)}
                        cy={toSvgY(isCenteredStage ? p.score2 * v2.y : p.proj2Y)}
                        r={selectedPointId === p.id ? "5" : "3.5"}
                        fill="var(--color-highlight)"
                        opacity="0.85"
                      />
                    </>
                  )}
                </g>
              );
            })}
          </g>
        )}

        {/* Stage 8: Reconstruction & Residual Error Lines */}
        {stageId === 8 && showResidualLines && (
          <g aria-label="Reconstruction error residual lines">
            {pca.reconstructedPoints.map((p) => {
              const origX = isCenteredStage ? p.rawX - pca.mean.x : p.rawX;
              const origY = isCenteredStage ? p.rawY - pca.mean.y : p.rawY;
              const reconX =
                selectedComponentsCount === 1
                  ? isCenteredStage
                    ? p.recon1X - pca.mean.x
                    : p.recon1X
                  : isCenteredStage
                    ? p.recon2X - pca.mean.x
                    : p.recon2X;
              const reconY =
                selectedComponentsCount === 1
                  ? isCenteredStage
                    ? p.recon1Y - pca.mean.y
                    : p.recon1Y
                  : isCenteredStage
                    ? p.recon2Y - pca.mean.y
                    : p.recon2Y;

              return (
                <g key={`recon-res-${p.id}`}>
                  <line
                    x1={toSvgX(origX)}
                    y1={toSvgY(origY)}
                    x2={toSvgX(reconX)}
                    y2={toSvgY(reconY)}
                    stroke="var(--color-highlight)"
                    strokeWidth={selectedPointId === p.id ? "2" : "1.2"}
                    strokeDasharray="2,2"
                    opacity={selectedPointId === p.id ? 1.0 : 0.55}
                  />
                  {/* Reconstructed point representation */}
                  <circle
                    cx={toSvgX(reconX)}
                    cy={toSvgY(reconY)}
                    r="3.5"
                    fill="var(--color-pale)"
                    stroke="var(--color-highlight)"
                    strokeWidth="1.5"
                  />
                </g>
              );
            })}
          </g>
        )}

        {/* Data Points */}
        <g aria-label="Dataset observations">
          {pca.rawPoints.map((p, i) => {
            const cx = isCenteredStage ? pca.centeredPoints[i]!.x : p.x;
            const cy = isCenteredStage ? pca.centeredPoints[i]!.y : p.y;
            const isSelected = selectedPointId === p.id;

            return (
              <circle
                key={`point-${p.id}`}
                cx={toSvgX(cx)}
                cy={toSvgY(cy)}
                r={isSelected ? 6.5 : 4.5}
                fill={
                  isSelected
                    ? "var(--color-highlight)"
                    : isCenteredStage
                      ? "var(--color-interactive)"
                      : "var(--color-primary)"
                }
                stroke="var(--color-background)"
                strokeWidth={isSelected ? 2.5 : 1}
                className="cursor-pointer transition-all duration-150 hover:opacity-100 hover:scale-125"
                opacity={selectedPointId !== null && !isSelected ? 0.35 : 0.88}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPoint(isSelected ? null : p.id);
                }}
              >
                <title>{`Observation #${p.id}: (${cx.toFixed(2)}, ${cy.toFixed(2)})`}</title>
              </circle>
            );
          })}
        </g>

        {/* Mean Vector Marker μ */}
        {showMean && (
          <g aria-label="Mean of dataset">
            {/* Crosshairs to axes when uncentered */}
            {!isCenteredStage && (
              <>
                <line
                  x1={toSvgX(pca.mean.x)}
                  y1={toSvgY(pca.mean.y)}
                  x2={toSvgX(pca.mean.x)}
                  y2={toSvgY(bounds.minY)}
                  stroke="var(--color-highlight)"
                  strokeDasharray="3,3"
                  strokeWidth="1"
                  opacity="0.5"
                />
                <line
                  x1={toSvgX(pca.mean.x)}
                  y1={toSvgY(pca.mean.y)}
                  x2={toSvgX(bounds.minX)}
                  y2={toSvgY(pca.mean.y)}
                  stroke="var(--color-highlight)"
                  strokeDasharray="3,3"
                  strokeWidth="1"
                  opacity="0.5"
                />
              </>
            )}

            <circle
              cx={toSvgX(anchorX)}
              cy={toSvgY(anchorY)}
              r="6"
              fill="var(--color-highlight)"
              stroke="var(--color-background)"
              strokeWidth="2"
            />
            <rect
              x={toSvgX(anchorX) - 3}
              y={toSvgY(anchorY) - 3}
              width="6"
              height="6"
              fill="var(--color-background)"
              transform={`rotate(45 ${toSvgX(anchorX)} ${toSvgY(anchorY)})`}
            />
            <text
              x={toSvgX(anchorX) + 10}
              y={toSvgY(anchorY) - 10}
              className="font-sans font-semibold text-[11px] fill-highlight"
            >
              {isCenteredStage
                ? "Origin μ = (0,0)"
                : `Mean μ = (${pca.mean.x.toFixed(2)}, ${pca.mean.y.toFixed(2)})`}
            </text>
          </g>
        )}

        {/* Eigenvectors Arrows */}
        {showEigenvectors && stageId >= 4 && (
          <g aria-label="Calculated eigenvectors">
            {/* Orthogonality Right Angle Symbol */}
            {(() => {
              const rSize = 14;
              const ax1 = anchorSvgX + v1.x * rSize;
              const ay1 = anchorSvgY - v1.y * rSize;
              const ax2 = anchorSvgX + (v1.x + v2.x) * rSize;
              const ay2 = anchorSvgY - (v1.y + v2.y) * rSize;
              const ax3 = anchorSvgX + v2.x * rSize;
              const ay3 = anchorSvgY - v2.y * rSize;

              return (
                <path
                  d={`M ${ax1} ${ay1} L ${ax2} ${ay2} L ${ax3} ${ay3}`}
                  fill="none"
                  stroke="var(--color-foreground)"
                  strokeOpacity="0.4"
                  strokeWidth="1.2"
                />
              );
            })()}

            {/* v1 Arrow (PC1) */}
            <line
              x1={anchorSvgX}
              y1={anchorSvgY}
              x2={toSvgX(v1EndX)}
              y2={toSvgY(v1EndY)}
              stroke="var(--color-interactive)"
              strokeWidth="3.2"
              markerEnd={`url(#${markerId1})`}
            />
            <text
              x={toSvgX(v1EndX) + 8}
              y={toSvgY(v1EndY) - 6}
              className="font-sans font-bold text-[12px] fill-interactive"
            >
              v₁ (PC1, λ₁={l1.toFixed(2)})
            </text>

            {/* v2 Arrow (PC2) */}
            <line
              x1={anchorSvgX}
              y1={anchorSvgY}
              x2={toSvgX(v2EndX)}
              y2={toSvgY(v2EndY)}
              stroke="var(--color-highlight)"
              strokeWidth="2.5"
              markerEnd={`url(#${markerId2})`}
            />
            <text
              x={toSvgX(v2EndX) + 8}
              y={toSvgY(v2EndY) - 6}
              className="font-sans font-bold text-[12px] fill-highlight"
            >
              v₂ (PC2, λ₂={l2.toFixed(2)})
            </text>
          </g>
        )}
      </svg>

      {/* Selected Point Floating Card */}
      {selectedPoint && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-highlight/40 bg-pale/40 px-3.5 py-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-highlight">#{selectedPoint.id}</span>
            <span className="text-muted-foreground">Original:</span>
            <span className="font-mono font-semibold">
              ({selectedPoint.rawX.toFixed(2)}, {selectedPoint.rawY.toFixed(2)})
            </span>
            <span className="text-muted-foreground">Centered:</span>
            <span className="font-mono">
              ({selectedPoint.centeredX.toFixed(2)}, {selectedPoint.centeredY.toFixed(2)})
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-interactive font-medium">PC1 Score (z₁):</span>
            <span className="font-mono font-semibold">{selectedPoint.score1.toFixed(3)}</span>
            <span className="text-highlight font-medium">PC2 Score (z₂):</span>
            <span className="font-mono font-semibold">{selectedPoint.score2.toFixed(3)}</span>
            <button
              type="button"
              onClick={() => onSelectPoint(null)}
              className="ml-2 rounded px-1.5 py-0.5 text-muted-foreground hover:bg-muted"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Canvas Footnote / Legend */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[11px] text-muted-foreground">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span
              className={`h-2.5 w-2.5 rounded-full ${isCenteredStage ? "bg-interactive" : "bg-primary"}`}
            />
            {isCenteredStage ? "Centered Points (Xc)" : "Observations (X)"}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rotate-45 bg-highlight" />
            Mean Vector (μ)
          </span>
          {stageId >= 4 && (
            <>
              <span className="flex items-center gap-1.5 text-interactive">
                <span className="h-0.5 w-3 bg-interactive" />
                PC1 (v₁)
              </span>
              <span className="flex items-center gap-1.5 text-highlight">
                <span className="h-0.5 w-3 bg-highlight" />
                PC2 (v₂)
              </span>
            </>
          )}
        </div>
        <span className="italic text-[10px]">
          Click any observation point to inspect coordinates
        </span>
      </div>
    </div>
  );
}
