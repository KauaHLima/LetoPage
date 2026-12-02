export default function Logo({ className = 'h-8 w-auto' }) {
  return (
    <svg
      viewBox="0 0 170 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="LETO"
    >
      {/* L */}
      <path d="M6 7H12V36H34V41H6V7Z" fill="#0B4A8B" />
      {/* E estilizado em 4 barras verde-água */}
      <rect x="43" y="7" width="32" height="5" rx="1" fill="#00C896" />
      <rect x="43" y="16.6" width="32" height="5" rx="1" fill="#00C896" />
      <rect x="43" y="26.3" width="32" height="5" rx="1" fill="#00C896" />
      <rect x="43" y="36" width="32" height="5" rx="1" fill="#00C896" />
      {/* T */}
      <path d="M84 7H118V12H104V41H98V12H84V7Z" fill="#0B4A8B" />
      {/* O */}
      <circle cx="144" cy="24" r="15" stroke="#0B4A8B" strokeWidth="5.5" />
    </svg>
  );
}
