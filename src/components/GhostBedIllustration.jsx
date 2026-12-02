export default function GhostBedIllustration({ className = '' }) {
  return (
    <div
      className={`relative mx-auto w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft sm:p-8 ${className}`.trim()}
    >
      <svg
        viewBox="0 0 420 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
        role="img"
        aria-label="Ilustração de um leito hospitalar indisponível cercado por etapas pendentes: transporte do paciente, limpeza e desinfecção e medicação de alta, marcado com um X vermelho."
      >
        {/* Fundo suave */}
        <circle cx="210" cy="178" r="132" fill="#F5F9FC" />
        <circle
          cx="210"
          cy="178"
          r="102"
          stroke="#1E88E5"
          strokeOpacity="0.16"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />

        {/* Linhas pontilhadas conectando os 3 gargalos ao leito */}
        <path
          d="M92 92 L162 152"
          stroke="#94A3B8"
          strokeWidth="1.75"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
        <path
          d="M210 66 L210 132"
          stroke="#94A3B8"
          strokeWidth="1.75"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
        <path
          d="M328 92 L258 152"
          stroke="#94A3B8"
          strokeWidth="1.75"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />

        {/* Nó 1 (Esquerda): Transporte */}
        <g transform="translate(46, 36)">
          <rect
            x="0"
            y="0"
            width="92"
            height="62"
            rx="14"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          {/* Ícone de transporte / movimento */}
          <circle cx="38" cy="24" r="5" fill="#1E88E5" />
          <path
            d="M33 34 H50 L54 44 M38 34 V43 M28 40 H48"
            stroke="#0B4A8B"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="33" cy="46" r="3.5" stroke="#1E88E5" strokeWidth="2" fill="#FFFFFF" />
          <circle cx="51" cy="46" r="3.5" stroke="#1E88E5" strokeWidth="2" fill="#FFFFFF" />
          <text
            x="46"
            y="78"
            textAnchor="middle"
            fill="#334155"
            fontSize="11"
            fontWeight="600"
            fontFamily="Inter, Arial, sans-serif"
          >
            Transporte
          </text>
        </g>

        {/* Nó 2 (Topo centro): Limpeza e Desinfecção */}
        <g transform="translate(164, 10)">
          <rect
            x="0"
            y="0"
            width="92"
            height="62"
            rx="14"
            fill="#FFFFFF"
            stroke="#F59E0B"
            strokeOpacity="0.6"
            strokeWidth="1.5"
          />
          {/* Ícone de limpeza / borrifador + brilhos */}
          <path
            d="M42 22 H52 V27 H49 L52 44 C52 46 50.5 47 48.5 47 H41.5 C39.5 47 38 46 38 44 L41 27 H42 V22 Z"
            fill="#FEF3C7"
            stroke="#D97706"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M44 22 V18 H52 M52 18 L57 16"
            stroke="#0B4A8B"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Brilho / desinfecção */}
          <path
            d="M30 22 L31.5 25.5 L35 27 L31.5 28.5 L30 32 L28.5 28.5 L25 27 L28.5 25.5 Z"
            fill="#00C896"
          />
          <text
            x="46"
            y="78"
            textAnchor="middle"
            fill="#334155"
            fontSize="11"
            fontWeight="600"
            fontFamily="Inter, Arial, sans-serif"
          >
            Limpeza
          </text>
        </g>

        {/* Nó 3 (Direita): Medicação de alta */}
        <g transform="translate(282, 36)">
          <rect
            x="0"
            y="0"
            width="92"
            height="62"
            rx="14"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          {/* Ícone de cápsula de medicação */}
          <g transform="translate(46, 31) rotate(-35)">
            <rect
              x="-14"
              y="-7"
              width="28"
              height="14"
              rx="7"
              fill="#FFFFFF"
              stroke="#0B4A8B"
              strokeWidth="2.2"
            />
            <path d="M0 -7 H7 A7 7 0 0 1 7 7 H0 Z" fill="#00C896" />
            <line x1="0" y1="-7" x2="0" y2="7" stroke="#0B4A8B" strokeWidth="2" />
          </g>
          <text
            x="46"
            y="78"
            textAnchor="middle"
            fill="#334155"
            fontSize="11"
            fontWeight="600"
            fontFamily="Inter, Arial, sans-serif"
          >
            Medicação
          </text>
        </g>

        {/* Leito Hospitalar Central */}
        <g transform="translate(105, 160)">
          {/* Sombra no chão */}
          <ellipse cx="105" cy="96" rx="92" ry="10" fill="#0B4A8B" fillOpacity="0.08" />

          {/* Cabeceira e peseira */}
          <rect x="14" y="16" width="12" height="72" rx="6" fill="#0B4A8B" />
          <rect x="184" y="34" width="12" height="54" rx="6" fill="#0B4A8B" />

          {/* Estrutura / estrado */}
          <rect x="22" y="64" width="166" height="14" rx="5" fill="#1E88E5" />

          {/* Rodinhas */}
          <circle cx="24" cy="90" r="6" fill="#334155" />
          <circle cx="186" cy="90" r="6" fill="#334155" />

          {/* Colchão (vago, mas bloqueado) */}
          <rect
            x="28"
            y="42"
            width="154"
            height="24"
            rx="8"
            fill="#FFFFFF"
            stroke="#0B4A8B"
            strokeWidth="2.5"
          />

          {/* Travesseiro */}
          <rect
            x="36"
            y="30"
            width="38"
            height="14"
            rx="6"
            fill="#E2E8F0"
            stroke="#0B4A8B"
            strokeWidth="2"
          />

          {/* Lençol / cobertura suave */}
          <path
            d="M78 44 H174 C178 44 180 46 180 50 V64 H78 V44 Z"
            fill="#F5F9FC"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />

          {/* Grade lateral do leito */}
          <rect
            x="64"
            y="54"
            width="78"
            height="16"
            rx="4"
            fill="none"
            stroke="#0B4A8B"
            strokeWidth="2"
            strokeOpacity="0.55"
          />
        </g>

        {/* Selo com X Vermelho indicando leito bloqueado/indisponível */}
        <g transform="translate(274, 146)">
          <circle cx="28" cy="28" r="26" fill="#FEE2E2" stroke="#FFFFFF" strokeWidth="4" />
          <circle cx="28" cy="28" r="20" fill="#EF4444" />
          <path
            d="M20 20 L36 36 M36 20 L20 36"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>

        {/* Legenda inferior dentro do SVG */}
        <g transform="translate(108, 286)">
          <rect
            x="0"
            y="0"
            width="204"
            height="32"
            rx="16"
            fill="#FEF2F2"
            stroke="#FECACA"
            strokeWidth="1.2"
          />
          <circle cx="20" cy="16" r="4.5" fill="#EF4444" />
          <text
            x="110"
            y="20"
            textAnchor="middle"
            fill="#991B1B"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="Inter, Arial, sans-serif"
          >
            Leito Fantasma • Indisponível
          </text>
        </g>
      </svg>
    </div>
  );
}
