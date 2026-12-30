import React, { useRef, useState } from 'react';

interface BookHardcoverProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** True for legacy square mockup images with baked-in white margins (e.g. Aardvark) */
  cropMockupMargin?: boolean;
  /** Enable subtle interactive 3D mouse tilt */
  interactiveTilt?: boolean;
  maxTilt?: number;
  onClick?: () => void;
}

/**
 * Renders a book cover with realistic hardcover spine crease, specular rim light,
 * subtle inner edge border, and deep editorial drop shadow matching the reference mockup.
 */
export const BookHardcover: React.FC<BookHardcoverProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  cropMockupMargin = false,
  interactiveTilt = false,
  maxTilt = 8,
  onClick,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [tiltTransform, setTiltTransform] = useState(
    'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  );
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const [error, setError] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactiveTilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * maxTilt * 2;
    const rx = (0.5 - py) * maxTilt * 2;
    setTiltTransform(
      `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.025, 1.025, 1.025)`
    );
    setGlare({ x: px * 100, y: py * 100, opacity: 0.24 });
  };

  const handleLeave = () => {
    if (!interactiveTilt) return;
    setTiltTransform('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={
        interactiveTilt
          ? {
              transform: tiltTransform,
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={`relative aspect-[2/3] w-full overflow-hidden rounded-l-[2px] rounded-r-[6px] bg-[#141918] shadow-[0_14px_30px_-8px_rgba(12,18,16,0.38),0_4px_10px_-2px_rgba(12,18,16,0.18)] transition-all duration-300 ease-out select-none ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {error ? (
        <div className="flex h-full w-full items-center justify-center p-5 text-center text-[#F7F7F5]">
          <span className="font-display text-xl">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setError(true)}
          className={`h-full w-full object-cover object-center transition-transform duration-500 ease-out ${
            cropMockupMargin
              ? 'scale-[1.48] group-hover:scale-[1.54]'
              : 'group-hover:scale-[1.03]'
          } ${imgClassName}`}
        />
      )}

      {/* Left vertical spine crease + fold highlight (matches hardcover reference) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[10%]"
        style={{
          background:
            'linear-gradient(to right, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 16%, rgba(0,0,0,0.42) 34%, rgba(255,255,255,0.2) 48%, rgba(0,0,0,0.16) 62%, transparent 100%)',
        }}
      />

      {/* Crisp right/top edge paper rim + subtle inner editorial border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-l-[2px] rounded-r-[6px]"
        style={{
          boxShadow:
            'inset 0 0 0 1px rgba(255,255,255,0.18), inset -1px 0 0 rgba(255,255,255,0.28), inset 0 1px 0 rgba(255,255,255,0.2)',
        }}
      />

      {/* Optional inner gallery hairline border matching Book_Design_Refrence */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6px] sm:inset-[8px] rounded-[2px] border border-white/15"
      />

      {/* Interactive diagonal sheen on hover */}
      {interactiveTilt && !error && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,248,230,0.55), transparent 58%)`,
          }}
        />
      )}
    </div>
  );
};
