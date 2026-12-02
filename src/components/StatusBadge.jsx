import { tokens } from '../data/tokens';

const STATUS_ALIASES = {
  LIVRE: 'LIVRE',
  FREE: 'LIVRE',
  OCUPADO: 'OCUPADO',
  OCCUPIED: 'OCUPADO',
  HIGIENIZAÇÃO: 'HIGIENIZAÇÃO',
  HIGIENIZACAO: 'HIGIENIZAÇÃO',
  CLEANING: 'HIGIENIZAÇÃO',
};

export default function StatusBadge({ status = 'LIVRE', pulse = false, className = '' }) {
  const normalizedKey = STATUS_ALIASES[String(status).toUpperCase()] ?? 'LIVRE';
  const config = tokens.colors.status[normalizedKey];

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold tracking-wide ${config.bgClass} ${config.textClass} ${config.borderClass} ${className}`.trim()}
    >
      <span className="relative flex h-2 w-2" aria-hidden="true">
        {pulse && (
          <span
            className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 motion-reduce:hidden"
            style={{ backgroundColor: config.dotColor }}
          />
        )}
        <span
          className="relative inline-flex h-2 w-2 rounded-full"
          style={{ backgroundColor: config.dotColor }}
        />
      </span>
      {config.label}
    </span>
  );
}
