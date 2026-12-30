import React, { useRef, useState } from 'react';

interface InteractiveTiltBookProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  maxTilt?: number;
  glare?: boolean;
  onClick?: () => void;
}

export const InteractiveTiltBook: React.FC<InteractiveTiltBookProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  maxTilt = 8,
  glare = true,
  onClick,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  );
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;
    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.025, 1.025, 1.025)`
    );
    setGlarePos({ x: px * 100, y: py * 100, opacity: 0.22 });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={{
        transform,
        transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        transformStyle: 'preserve-3d',
      }}
    >
      {imgError ? (
        <div className="flex aspect-[3/4] w-full items-center justify-center rounded-sm bg-[#1A2220] p-6 text-center text-[#F7F7F5]">
          <span className="font-display text-2xl">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`block w-full h-auto ${imgClassName}`}
        />
      )}
      {glare && !imgError && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-sm transition-opacity duration-300"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,248,230,0.65), transparent 58%)`,
          }}
        />
      )}
    </div>
  );
};
