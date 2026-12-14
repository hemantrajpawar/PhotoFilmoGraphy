import * as React from 'react';
import { cn } from '@/lib/utils';
// Preserve the original responsive image wrapper and fit behavior using local originals.
const Image = React.forwardRef(({ src, fittingType = 'fill', originWidth, originHeight,
  focalPointX, focalPointY, quality, className, style, onError, ...props }, ref) => {
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => setFailed(false), [src]);
  const aspectRatio = originWidth && originHeight ? `${originWidth} / ${originHeight}` : undefined;
  const wrapperProps = Object.fromEntries(Object.entries(props).filter(([k]) => k.startsWith('data-')));
  const imageProps = Object.fromEntries(Object.entries(props).filter(([k]) => !k.startsWith('data-')));
  return <span ref={ref} className={cn('inline-block relative', className)} style={{ aspectRatio, ...style }} {...wrapperProps}>
    <span className="block relative w-full h-full overflow-hidden">
      <img src={failed || !src ? '/images/unavailable.svg' : src} className={cn('w-full h-full inset-0 absolute', fittingType === 'fit' ? 'object-contain' : 'object-cover')}
        style={typeof focalPointX === 'number' && typeof focalPointY === 'number' ? { objectPosition: `${focalPointX * 100}% ${focalPointY * 100}%` } : undefined}
        loading="lazy" {...imageProps} onError={e => { if (!failed) { setFailed(true); onError?.(e); } }} />
    </span>
  </span>;
});
Image.displayName = 'Image';
export { Image };
