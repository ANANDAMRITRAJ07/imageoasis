import { motion, useReducedMotion } from 'framer-motion'

const MOUNTS = [
  'M0 70 L40 30 L70 55 L105 15 L150 70 Z',
  'M0 70 L30 42 L62 60 L96 22 L128 50 L150 70 Z',
  'M0 70 L50 36 L82 58 L120 26 L150 70 Z',
]
const STAR =
  'M0 -6 L1.8 -1.9 L6.2 -1.6 L2.9 1.3 L3.9 5.6 L0 3.3 L-3.9 5.6 L-2.9 1.3 L-6.2 -1.6 L-1.8 -1.9 Z'

// A small browser window with a picture and two lines of text
function Win({ x, y, rot, w, h, scene, hot, float, dur, reduce }) {
  const iw = w - 28
  const ih = Math.round(h * 0.48)
  const ty = 32 + ih + 14

  return (
    <motion.g
      animate={reduce ? undefined : { y: [0, -float, 0] }}
      transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut' }}
    >
      <g transform={`translate(${x} ${y}) rotate(${rot})`}>
        <rect
          width={w}
          height={h}
          rx="14"
          fill="url(#oasis-win)"
          stroke={hot ? '#ff5a1f' : 'rgba(255,255,255,.14)'}
          strokeWidth={hot ? 1.6 : 1}
        />
        {[16, 29, 42].map((cx) => (
          <circle key={cx} cx={cx} cy="16" r="3.5" fill="rgba(255,255,255,.25)" />
        ))}
        <rect
          x="14"
          y="32"
          width={iw}
          height={ih}
          rx="8"
          fill={`url(#oasis-img${scene})`}
        />
        <g transform={`translate(14 32) scale(${iw / 150} ${ih / 70})`}>
          <path d={MOUNTS[scene]} fill="rgba(255,255,255,.16)" />
        </g>
        {hot && (
          <circle cx={14 + iw * 0.78} cy={32 + ih * 0.28} r="9" fill="#ff5a1f" />
        )}
        <rect
          x="14"
          y={ty}
          width={iw * 0.55}
          height="6"
          rx="3"
          fill="rgba(255,255,255,.22)"
        />
        <rect
          x="14"
          y={ty + 12}
          width={iw * 0.35}
          height="6"
          rx="3"
          fill="rgba(255,255,255,.12)"
        />
        {hot && (
          <g transform={`translate(${w - 6} 6)`}>
            <circle r="13" fill="#ff5a1f" />
            <path d={STAR} fill="#0a0a0a" transform="scale(1.3)" />
          </g>
        )}
      </g>
    </motion.g>
  )
}

function Chip({ x, y, label, delay, reduce }) {
  const w = label.length * 8 + 22
  return (
    <motion.g
      animate={reduce ? undefined : { y: [0, -7, 0] }}
      transition={{ duration: 3.6, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      <g transform={`translate(${x} ${y})`}>
        <rect
          width={w}
          height="26"
          rx="4"
          fill="#0f0f0f"
          stroke="rgba(255,255,255,.25)"
        />
        <circle cx="12" cy="13" r="3" fill="#ff5a1f" />
        <text
          x="22"
          y="17"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="1.2"
          fill="#f4f4f2"
          fontFamily="Archivo, system-ui, sans-serif"
        >
          {label}
        </text>
      </g>
    </motion.g>
  )
}

export default function DirectoryIllustration() {
  const reduce = useReducedMotion()

  return (
    <svg
      viewBox="0 0 520 430"
      className="h-auto w-full"
      role="img"
      aria-label="Illustration of wallpaper sites being searched"
    >
      <defs>
        <linearGradient id="oasis-win" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#222" />
          <stop offset="1" stopColor="#141414" />
        </linearGradient>
        <linearGradient id="oasis-img0" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b2a22" />
          <stop offset="1" stopColor="#1c1c1c" />
        </linearGradient>
        <linearGradient id="oasis-img1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2b2b2b" />
          <stop offset="1" stopColor="#4a2f22" />
        </linearGradient>
        <linearGradient id="oasis-img2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5a2d1a" />
          <stop offset="1" stopColor="#1d1d1d" />
        </linearGradient>
      </defs>

      <circle
        cx="260"
        cy="215"
        r="200"
        fill="none"
        stroke="rgba(255,255,255,.08)"
        strokeDasharray="3 8"
      />

      <Win x={24} y={90} rot={-7} w={230} h={160} scene={0} float={6} dur={7} reduce={reduce} />
      <Win x={268} y={28} rot={6} w={220} h={150} scene={1} float={8} dur={8} reduce={reduce} />
      <Win x={120} y={212} rot={0} w={270} h={180} scene={2} hot float={5} dur={6} reduce={reduce} />

      <Chip x={18} y={24} label="FREE" delay={0} reduce={reduce} />
      <Chip x={410} y={222} label="4K" delay={0.8} reduce={reduce} />
      <Chip x={392} y={372} label="PHONE" delay={1.6} reduce={reduce} />

      {/* Magnifier drifting across the windows */}
      <motion.g
        animate={reduce ? undefined : { x: [0, 90, 40, -10, 0], y: [0, 30, 70, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      >
        <g transform="translate(170 120)">
          <circle
            r="44"
            fill="rgba(255,90,31,.07)"
            stroke="#fff"
            strokeOpacity=".85"
            strokeWidth="4"
          />
          <path
            d="M-30 -18 A34 34 0 0 1 -6 -36"
            fill="none"
            stroke="#fff"
            strokeOpacity=".5"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="31"
            y1="31"
            x2="62"
            y2="62"
            stroke="#ff5a1f"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </g>
      </motion.g>
    </svg>
  )
}