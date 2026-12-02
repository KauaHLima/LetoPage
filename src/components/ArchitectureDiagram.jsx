export default function ArchitectureDiagram({ className = '' }) {
  return (
    <div
      className={`overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] p-5 shadow-soft-hover backdrop-blur-md sm:p-7 ${className}`.trim()}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-leto-teal motion-safe:animate-pulse"
          />
          <p className="font-heading text-xs font-extrabold uppercase tracking-[0.14em] text-leto-teal">
            Fluxo de Pacotes em Tempo Real
          </p>
        </div>
        <span className="text-xs text-slate-300">
          Sensores → MQTT → Node.js → PostgreSQL → Dashboard &amp; App
        </span>
      </div>

      <div
        tabIndex={0}
        aria-label="Diagrama de arquitetura rolável horizontalmente"
        className="overflow-x-auto rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        <svg
          viewBox="0 0 960 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full min-w-[680px]"
          role="img"
          aria-label="Diagrama de arquitetura do LETO com fluxo de dados animado: Sensores, QR Code e RFID enviam pacotes via MQTT para o Backend Node.js, que persiste no PostgreSQL Neon e entrega atualizações em tempo real para o Dashboard Web e o App Móvel."
        >
          <defs>
            <marker
              id="arrow-teal"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#00C896" />
            </marker>
          </defs>

          {/* Nó 1: Sensores / QR / RFID */}
          <g transform="translate(12, 62)">
            <rect
              width="148"
              height="96"
              rx="14"
              fill="#0B2547"
              stroke="#38BDF8"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
            <text
              x="74"
              y="32"
              textAnchor="middle"
              fill="#00C896"
              fontSize="10"
              fontWeight="800"
              fontFamily="Montserrat, Arial, sans-serif"
              letterSpacing="0.8"
            >
              CAMPO / LEITOS
            </text>
            <text
              x="74"
              y="55"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="13"
              fontWeight="700"
              fontFamily="Inter, Arial, sans-serif"
            >
              Sensores / QR
            </text>
            <text
              x="74"
              y="74"
              textAnchor="middle"
              fill="#CBD5E1"
              fontSize="12"
              fontWeight="500"
              fontFamily="Inter, Arial, sans-serif"
            >
              e RFID
            </text>
          </g>

          {/* Linha 1 -> 2 (trilho + pacote animado stroke-dashoffset) */}
          <line
            x1="164"
            y1="110"
            x2="206"
            y2="110"
            stroke="#00C896"
            strokeOpacity="0.28"
            strokeWidth="2.4"
          />
          <line
            x1="164"
            y1="110"
            x2="206"
            y2="110"
            stroke="#00C896"
            strokeWidth="2.4"
            strokeLinecap="round"
            markerEnd="url(#arrow-teal)"
            className="animate-data-flow"
          />

          {/* Nó 2: MQTT */}
          <g transform="translate(212, 70)">
            <rect
              width="108"
              height="80"
              rx="14"
              fill="#0B2547"
              stroke="#00C896"
              strokeOpacity="0.7"
              strokeWidth="1.5"
            />
            <text
              x="54"
              y="34"
              textAnchor="middle"
              fill="#7DD3FC"
              fontSize="10"
              fontWeight="800"
              fontFamily="Montserrat, Arial, sans-serif"
              letterSpacing="0.8"
            >
              PROTOCOLO
            </text>
            <text
              x="54"
              y="56"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="15"
              fontWeight="800"
              fontFamily="Montserrat, Arial, sans-serif"
            >
              MQTT
            </text>
          </g>

          {/* Linha 2 -> 3 */}
          <line
            x1="324"
            y1="110"
            x2="366"
            y2="110"
            stroke="#00C896"
            strokeOpacity="0.28"
            strokeWidth="2.4"
          />
          <line
            x1="324"
            y1="110"
            x2="366"
            y2="110"
            stroke="#00C896"
            strokeWidth="2.4"
            strokeLinecap="round"
            markerEnd="url(#arrow-teal)"
            className="animate-data-flow"
          />

          {/* Nó 3: Backend Node.js */}
          <g transform="translate(372, 54)">
            <rect
              width="168"
              height="112"
              rx="16"
              fill="#1E88E5"
              fillOpacity="0.2"
              stroke="#7DD3FC"
              strokeWidth="1.8"
            />
            <text
              x="84"
              y="30"
              textAnchor="middle"
              fill="#00C896"
              fontSize="10"
              fontWeight="800"
              fontFamily="Montserrat, Arial, sans-serif"
              letterSpacing="0.8"
            >
              ORQUESTRAÇÃO
            </text>
            <text
              x="84"
              y="55"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="15"
              fontWeight="800"
              fontFamily="Montserrat, Arial, sans-serif"
            >
              Backend Node.js
            </text>
            <text
              x="84"
              y="76"
              textAnchor="middle"
              fill="#E2E8F0"
              fontSize="11"
              fontFamily="Inter, Arial, sans-serif"
            >
              Orientado a eventos
            </text>
            <text
              x="84"
              y="94"
              textAnchor="middle"
              fill="#7DD3FC"
              fontSize="11"
              fontWeight="600"
              fontFamily="Inter, Arial, sans-serif"
            >
              APIs REST
            </text>
          </g>

          {/* Linha 3 -> 4 */}
          <line
            x1="544"
            y1="110"
            x2="586"
            y2="110"
            stroke="#00C896"
            strokeOpacity="0.28"
            strokeWidth="2.4"
          />
          <line
            x1="544"
            y1="110"
            x2="586"
            y2="110"
            stroke="#00C896"
            strokeWidth="2.4"
            strokeLinecap="round"
            markerEnd="url(#arrow-teal)"
            className="animate-data-flow"
          />

          {/* Nó 4: PostgreSQL (Neon) */}
          <g transform="translate(592, 62)">
            <rect
              width="142"
              height="96"
              rx="14"
              fill="#0B2547"
              stroke="#38BDF8"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
            <text
              x="71"
              y="32"
              textAnchor="middle"
              fill="#7DD3FC"
              fontSize="10"
              fontWeight="800"
              fontFamily="Montserrat, Arial, sans-serif"
              letterSpacing="0.8"
            >
              PERSISTÊNCIA
            </text>
            <text
              x="71"
              y="55"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="14"
              fontWeight="800"
              fontFamily="Montserrat, Arial, sans-serif"
            >
              PostgreSQL
            </text>
            <text
              x="71"
              y="74"
              textAnchor="middle"
              fill="#CBD5E1"
              fontSize="11.5"
              fontFamily="Inter, Arial, sans-serif"
            >
              Serverless (Neon)
            </text>
          </g>

          {/* Bifurcação 4 -> 5a (Dashboard Web) e 5b (App Móvel) */}
          <path
            d="M738 110 H764 V58 H786"
            stroke="#00C896"
            strokeOpacity="0.28"
            strokeWidth="2.4"
            fill="none"
          />
          <path
            d="M738 110 H764 V58 H786"
            stroke="#00C896"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
            markerEnd="url(#arrow-teal)"
            className="animate-data-flow"
          />

          <path
            d="M738 110 H764 V162 H786"
            stroke="#00C896"
            strokeOpacity="0.28"
            strokeWidth="2.4"
            fill="none"
          />
          <path
            d="M738 110 H764 V162 H786"
            stroke="#00C896"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
            markerEnd="url(#arrow-teal)"
            className="animate-data-flow"
          />

          {/* Nó 5a: Dashboard Web */}
          <g transform="translate(792, 20)">
            <rect
              width="156"
              height="76"
              rx="14"
              fill="#0B2547"
              stroke="#00C896"
              strokeOpacity="0.75"
              strokeWidth="1.5"
            />
            <text
              x="78"
              y="30"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="13.5"
              fontWeight="800"
              fontFamily="Montserrat, Arial, sans-serif"
            >
              Dashboard Web
            </text>
            <text
              x="78"
              y="50"
              textAnchor="middle"
              fill="#7DD3FC"
              fontSize="11"
              fontWeight="600"
              fontFamily="Inter, Arial, sans-serif"
            >
              React + Tailwind CSS
            </text>
            <text
              x="78"
              y="65"
              textAnchor="middle"
              fill="#CBD5E1"
              fontSize="10"
              fontFamily="Inter, Arial, sans-serif"
            >
              Tempo real para NIR
            </text>
          </g>

          {/* Nó 5b: App Móvel */}
          <g transform="translate(792, 124)">
            <rect
              width="156"
              height="76"
              rx="14"
              fill="#0B2547"
              stroke="#00C896"
              strokeOpacity="0.75"
              strokeWidth="1.5"
            />
            <text
              x="78"
              y="30"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="13.5"
              fontWeight="800"
              fontFamily="Montserrat, Arial, sans-serif"
            >
              App Móvel
            </text>
            <text
              x="78"
              y="50"
              textAnchor="middle"
              fill="#7DD3FC"
              fontSize="11"
              fontWeight="600"
              fontFamily="Inter, Arial, sans-serif"
            >
              React Native
            </text>
            <text
              x="78"
              y="65"
              textAnchor="middle"
              fill="#CBD5E1"
              fontSize="10"
              fontFamily="Inter, Arial, sans-serif"
            >
              Notificações em tempo real
            </text>
          </g>
        </svg>
      </div>
      <p className="mt-3 text-center text-xs text-slate-300 md:hidden">
        Deslize horizontalmente para visualizar todo o diagrama.
      </p>
    </div>
  );
}
