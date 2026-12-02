export default function SectionDivider({
  from = '#FFFFFF',
  to = '#F5F9FC',
  flip = false,
  className = '',
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative -my-px overflow-hidden leading-none ${className}`.trim()}
      style={{ backgroundColor: from }}
    >
      <svg
        viewBox="0 0 1440 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className={`block h-8 w-full sm:h-12 lg:h-16 ${flip ? '-scale-x-100' : ''}`}
      >
        <path
          d="M0 24C240 68 480 72 720 42C960 12 1200 4 1440 38V72H0V24Z"
          fill={to}
        />
      </svg>
    </div>
  );
}
