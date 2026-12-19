import React from 'react';
import { BrushStroke, IllustrationKey } from '../../types/app';
import { renderAnimalIllustration } from './animalIllustrations';
import { renderObjectIllustration } from './objectIllustrations';

interface ColorableIllustrationProps {
  illustration: IllustrationKey;
  letter?: string;
  regionColors: Record<string, string>;
  strokes?: BrushStroke[];
  onRegionClick?: (regionId: string) => void;
  interactive?: boolean;
  className?: string;
  svgRef?: React.RefObject<SVGSVGElement | null>;
  onPointerDown?: React.PointerEventHandler<SVGSVGElement>;
  onPointerMove?: React.PointerEventHandler<SVGSVGElement>;
  onPointerUp?: React.PointerEventHandler<SVGSVGElement>;
  onPointerCancel?: React.PointerEventHandler<SVGSVGElement>;
}

export const ColorableIllustration: React.FC<ColorableIllustrationProps> = ({
  illustration,
  letter,
  regionColors,
  strokes = [],
  onRegionClick,
  interactive = false,
  className = 'w-full h-full',
  svgRef,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
}) => {
  const fillOf = (id: string) => regionColors[id] || '#FFFFFF';
  const onTap = (id: string) => {
    if (interactive && onRegionClick) {
      onRegionClick(id);
    }
  };

  const renderedArt =
    renderAnimalIllustration(illustration, { fillOf, onTap, interactive }) ||
    renderObjectIllustration(illustration, { fillOf, onTap, interactive });

  const clipId = React.useId();
  const hasLetter = Boolean(letter);
  const viewWidth = hasLetter ? 460 : 320;
  const viewBox = `0 0 ${viewWidth} 320`;

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      className={className}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="4" y="4" width={viewWidth - 8} height="312" rx="18" />
        </clipPath>
      </defs>
      <rect
        x="0"
        y="0"
        width={viewWidth}
        height="320"
        fill="#FFFFFF"
        rx="20"
      />
      {hasLetter && (
        <g>
          <text
            x="84"
            y="214"
            textAnchor="middle"
            fontSize="164"
            fontWeight="800"
            fontFamily="Cairo, Fredoka, sans-serif"
            fill={fillOf('letter')}
            stroke="#1E293B"
            strokeWidth="6"
            strokeLinejoin="round"
            className={interactive ? 'cursor-pointer transition-opacity hover:opacity-90' : ''}
            onClick={
              interactive
                ? (e) => {
                    e.stopPropagation();
                    onTap('letter');
                  }
                : undefined
            }
          >
            {letter}
          </text>
        </g>
      )}
      <g transform={hasLetter ? 'translate(132, 0)' : undefined}>{renderedArt}</g>
      <g clipPath={`url(#${clipId})`} pointerEvents="none">
        {strokes.map((stroke) => {
          if (stroke.points.length === 0) return null;
          if (stroke.points.length === 1) {
            return (
              <circle
                key={stroke.id}
                cx={stroke.points[0].x}
                cy={stroke.points[0].y}
                r={stroke.size / 2}
                fill={stroke.color}
              />
            );
          }
          const d = stroke.points
            .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
            .join(' ');
          return (
            <path
              key={stroke.id}
              d={d}
              fill="none"
              stroke={stroke.color}
              strokeWidth={stroke.size}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}
      </g>
    </svg>
  );
};
