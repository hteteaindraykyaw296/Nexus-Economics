import { Droplet, Zap, FlaskConical } from "lucide-react";
const seq = (n: number) => Array.from({ length: n }, (_, i) => i);
function Bloom({ x, y, r, s }: { x: number; y: number; r: number; s: number }) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}
      stroke="#685139"
      strokeWidth="1.2"
    >
      <path
        fill="#927135"
        d="M-6 24Q-45 17 -50 -24L-29 -11L-32 -32L3 -7L30 -31L26 -8L47 -25Q43 17 5 27Z"
      />
      {[-1, 1, 0].map((i) => (
        <g
          key={i}
          transform={`translate(${i * 21} ${i ? -11 : -1}) rotate(${i * 33})`}
        >
          <path
            fill="url(#cotton)"
            d="M-3 20Q-19 21 -23 6Q-31 -2 -24 -13Q-27 -27 -13 -32Q-4 -43 6 -36Q22 -37 24 -21Q34 -12 24 1Q22 16 10 17Z"
          />
          {seq(11).map((k) => (
            <path
              key={k}
              fill="none"
              opacity=".47"
              strokeWidth=".7"
              d={`M${k - 7} 18 Q${k * 3 - 22} 14 ${k * 4 - 23} ${-8 + 6 * Math.cos(k * 3)}`}
            />
          ))}
        </g>
      ))}
      <path
        fill="#ad803b"
        d="M0 28Q-24 25 -40 -2L-22 11L-16 9L-7 18L-5 8L3 22L26 10L22 17L43 0Q24 26 0 28"
      />
      <path fill="none" d="M-30 9L0 26L30 13M-14 14L0 26L-2 18" />
    </g>
  );
}
function Roll({
  x,
  y,
  color,
  angle,
}: {
  x: number;
  y: number;
  color: string;
  angle: number;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${angle})`}
      stroke="#442f26"
      strokeWidth="1"
    >
      <defs>
        <path id={color.slice(1)} d="M0 -57H307C365 -57 365 57 307 57H0Z" />
      </defs>
      <use href={"#" + color.slice(1)} fill={color} />
      {["shade", "weave"].map((id) => (
        <use key={id} href={"#" + color.slice(1)} fill={"url(#" + id + ")"} />
      ))}
      {[15, 20, 24, 43, 47, 278, 283, 301, 305].map((k) => (
        <path
          key={k}
          d={`M${k} -56c54 0 54 112 0 112`}
          stroke="#ffe6b1"
          opacity=".85"
          strokeWidth={k % 2 ? 1 : 3}
          fill="none"
        />
      ))}
      {[34, 292].map((k) => (
        <path
          key={k}
          d={`M${k} -56c54 0 54 112 0 112`}
          stroke="#ffe6b1"
          strokeDasharray="2 3"
          strokeWidth="10"
          opacity=".74"
          fill="none"
        />
      ))}
      <ellipse rx="42" ry="57" fill={color} />
      {seq(21).map((k) => (
        <ellipse
          key={k}
          rx={41 - k * 1.32}
          ry={56 - k * 1.78}
          opacity=".55"
          fill="none"
          stroke={k % 2 ? "#ffebc8" : "#281c1a"}
          strokeWidth=".87"
        />
      ))}
      <ellipse fill="#d5ad72" rx="14" ry="19" />
      <ellipse fill="#452f25" cx="-1" rx="10" ry="15" />
      <path fill="#1e1713" d="M-4 -14q14 14 0 28q-15 -14 0 -28" />
    </g>
  );
}
export default function Mill() {
  return (
    <svg
      viewBox="0 0 640 520"
      role="img"
      aria-label="Conceptual illustration of cotton and woven textile rolls connected to water, energy and chemical inputs at a textile mill"
    >
      <defs>
        <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0H0V30" stroke="#a69b81" opacity=".33" fill="none" />
        </pattern>
        <pattern id="weave" width="4" height="4" patternUnits="userSpaceOnUse">
          <path
            d="M0 0H4M0 2H4"
            stroke="#fff6cd"
            opacity=".24"
            strokeWidth=".7"
          />
          <path
            d="M1 0V4M3 0V4"
            stroke="#230d08"
            opacity=".4"
            strokeWidth=".75"
          />
        </pattern>
        <linearGradient id="shade" x2="0" y2="1">
          {[
            "#14091060",
            "#ffedd538",
            "#ffedd509",
            "#190b0a60",
            "#190b0abb",
            "#190b0a66",
          ].map((c, i) => (
            <stop
              key={i}
              offset={[0, 0.22, 0.45, 0.75, 0.94, 1][i]}
              stopColor={c}
            />
          ))}
        </linearGradient>
        <radialGradient id="cotton" cx=".44" cy=".3" r=".73">
          <stop stopColor="#fffef8" />
          <stop offset=".64" stopColor="#fbf4de" />
          <stop offset="1" stopColor="#b19669" />
        </radialGradient>
        <radialGradient id="fade">
          <stop offset=".6" stopColor="white" />
          <stop offset="1" />
        </radialGradient>
        <mask id="mask">
          <rect width="640" height="520" fill="url(#fade)" />
        </mask>
        <radialGradient id="shadow">
          <stop stopColor="#503115" stopOpacity=".48" />
          <stop offset="1" stopColor="#68482a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="520" fill="url(#grid)" mask="url(#mask)" />
      <g fill="none" stroke="#be9951" opacity=".68">
        <circle cx="330" cy="267" r="218" strokeDasharray="3 5" />
        <circle cx="330" cy="267" r="193" />
        <path d="M36 267H622M330 22V494" strokeDasharray="7 5" />
      </g>
      <g stroke="#907b59" strokeWidth="1.25" fill="#f7f1e2" opacity=".7">
        {[406, 448].map((x, i) => (
          <g key={x} transform={`translate(${x} ${80 + i * 32})`}>
            <path d="M-7 180L0 0H16L22 180Z" />
            <path d="M-2 0H18V5H-2ZM-1 14H17V19H-1ZM-1 32H17V37H-1Z" />
            {seq(6).map((k) => (
              <path key={k} d={`M${10 + k} 5v160`} opacity=".46" />
            ))}
          </g>
        ))}
        {seq(4).map((i) => (
          <g key={i} transform={`translate(${270 + 75 * i} 160)`}>
            <path d="M0 135V42L75 0V135Z" />
            <path d="M0 48L75 6M25 37L68 14V37ZM1 49H75" />
            {seq(4).map((j) => (
              <path
                key={j}
                fill="#d2cdaf"
                d={`M${7 + 17 * j} 58h11v29h-11ZM${7 + 17 * j} 71h11`}
              />
            ))}
          </g>
        ))}
      </g>
      <ellipse cx="326" cy="422" rx="275" ry="47" fill="url(#shadow)" />
      <g fill="none" stroke="#725430" strokeWidth="5">
        <path d="M299 376Q185 273 227 101M224 283Q170 258 126 174M211 223Q263 191 293 144M236 316Q140 331 87 286" />
        <path
          stroke="#d1a961"
          strokeWidth="2"
          d="M299 376Q185 273 227 101M224 283Q170 258 126 174"
        />
      </g>
      {[
        [201, 240, -60],
        [216, 190, -30],
        [206, 275, -105],
        [159, 303, -78],
        [239, 169, 17],
        [151, 231, -71],
      ].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(.83)`}>
          <path
            fill={i % 2 ? "#818057" : "#536550"}
            stroke="#404732"
            d="M0 0Q-34 -5 -41 -57L-21 -44L-13 -83L0 -108L21 -45L36 -55Q30 -4 0 0"
          />
          <path
            stroke="#e3c68a"
            strokeWidth="1.4"
            fill="none"
            d="M0 0L0 -97M0 -16L-31 -44M0 -26L28 -45M0 -48L-13 -71M0 -38L15 -61"
          />
        </g>
      ))}
      <Bloom x={219} y={114} r={9} s={1.16} />
      <Bloom x={123} y={194} r={-33} s={1.07} />
      <Bloom x={291} y={161} r={36} s={0.88} />
      <Bloom x={89} y={293} r={-46} s={0.85} />
      <Roll x={244} y={337} color="#bc812d" angle={-11} />
      <Roll x={164} y={390} color="#216765" angle={-10} />
      <Roll x={211} y={294} color="#961e3e" angle={-11} />
      {[
        [Droplet, 81, 100, "#246a68", "M81 129V149L119 167"],
        [Zap, 336, 47, "#ac7416", "M336 76V107L389 139H409"],
        [FlaskConical, 588, 137, "#861b32", "M588 166V210L536 242"],
      ].map(([Icon, x, y, color, d]: any) => (
        <g key={x} stroke={color}>
          <path d={d} fill="none" strokeDasharray="5 3" strokeWidth="1.7" />
          <circle cx={x} cy={y} r="29" fill="#fffcf5" strokeWidth="1.6" />
          <Icon
            x={x - 14}
            y={y - 14}
            size={28}
            color={color}
            strokeWidth={1.7}
          />
        </g>
      ))}
    </svg>
  );
}
