const PRESETS = {
  default: [
    {
      position: '-top-32 -right-32 h-[28rem] w-[28rem] sm:h-[36rem] sm:w-[36rem]',
      gradient: 'radial-gradient(circle, rgba(30, 136, 229, 0.07) 0%, rgba(0, 200, 150, 0.04) 48%, transparent 72%)',
    },
    {
      position: '-bottom-36 -left-36 h-[26rem] w-[26rem] sm:h-[34rem] sm:w-[34rem]',
      gradient: 'radial-gradient(circle, rgba(0, 200, 150, 0.07) 0%, rgba(30, 136, 229, 0.04) 48%, transparent 72%)',
    },
  ],
  topLeftBottomRight: [
    {
      position: '-top-32 -left-32 h-[28rem] w-[28rem] sm:h-[34rem] sm:w-[34rem]',
      gradient: 'radial-gradient(circle, rgba(0, 200, 150, 0.06) 0%, rgba(30, 136, 229, 0.04) 50%, transparent 72%)',
    },
    {
      position: '-bottom-32 -right-32 h-[26rem] w-[26rem] sm:h-[34rem] sm:w-[34rem]',
      gradient: 'radial-gradient(circle, rgba(30, 136, 229, 0.07) 0%, rgba(0, 200, 150, 0.04) 50%, transparent 72%)',
    },
  ],
  subtle: [
    {
      position: 'top-1/2 -right-40 -translate-y-1/2 h-[30rem] w-[30rem]',
      gradient: 'radial-gradient(circle, rgba(30, 136, 229, 0.06) 0%, rgba(0, 200, 150, 0.03) 50%, transparent 72%)',
    },
  ],
};

export default function BackgroundCircles({ variant = 'default', className = '' }) {
  const circles = PRESETS[variant] ?? PRESETS.default;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`.trim()}
    >
      {circles.map((circle, index) => (
        <div
          key={index}
          className={`absolute rounded-full ${circle.position}`}
          style={{ background: circle.gradient }}
        />
      ))}
    </div>
  );
}
