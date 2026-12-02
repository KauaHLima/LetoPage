import { useEffect, useRef, useState } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export default function ParallaxImage({
  src,
  alt,
  width,
  height,
  offset = 40,
  loading = 'lazy',
  fetchPriority,
  className = '',
  imgClassName = '',
  style,
}) {
  const containerRef = useRef(null);
  const imgRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete) {
      setLoaded(true);
    }
  }, [src]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-gradient-to-br from-slate-100 via-leto-surface to-blue-50 ${className}`.trim()}
      style={style}
    >
      <m.img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        onLoad={() => setLoaded(true)}
        style={prefersReducedMotion ? undefined : { y }}
        className={`h-full w-full object-cover transition-all duration-500 motion-reduce:transition-none ${
          prefersReducedMotion ? '' : 'scale-[1.12]'
        } ${loaded ? 'blur-0 opacity-100' : 'blur-md opacity-70'} ${imgClassName}`.trim()}
      />
    </div>
  );
}
