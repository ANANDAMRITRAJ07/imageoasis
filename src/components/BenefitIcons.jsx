import { motion, useReducedMotion } from 'framer-motion'

const loop = { repeat: Infinity, ease: 'easeInOut' }

// Dark rounded tile that turns orange when the card is hovered
function Frame({ children }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-ink text-white transition duration-300 group-hover:bg-accent group-hover:text-black"
    >
      <svg
        viewBox="0 0 32 32"
        width="34"
        height="34"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </div>
  )
}

// 01 Hand-picked: a star draws itself, fills, then fades
export function PickedIcon() {
  const reduce = useReducedMotion()
  return (
    <Frame>
      <motion.path
        d="M16 3.5 L19.8 11.6 L28.5 12.7 L22.1 18.8 L23.8 27.5 L16 23.3 L8.2 27.5 L9.9 18.8 L3.5 12.7 L12.2 11.6 Z"
        fill="currentColor"
        animate={
          reduce
            ? { fillOpacity: 0.9 }
            : { pathLength: [0, 1, 1, 1], fillOpacity: [0, 0, 1, 0] }
        }
        transition={{ ...loop, duration: 3.2, times: [0, 0.45, 0.65, 1] }}
      />
    </Frame>
  )
}

// 02 Free first: a price tag that swings, with a pulsing hole
export function TagIcon() {
  const reduce = useReducedMotion()
  return (
    <Frame>
      <g transform="translate(2.8 2.8) scale(1.1)">
        <motion.g
          style={{ originX: 0.3, originY: 0.3 }}
          animate={reduce ? undefined : { rotate: [0, -10, 8, -4, 0] }}
          transition={{ ...loop, duration: 2.6, repeatDelay: 0.6 }}
        >
          <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
          <motion.circle
            cx="7.5"
            cy="7.5"
            r="1.3"
            fill="currentColor"
            stroke="none"
            animate={reduce ? undefined : { scale: [1, 1.7, 1], opacity: [1, 0.5, 1] }}
            transition={{ ...loop, duration: 1.8 }}
          />
        </motion.g>
      </g>
    </Frame>
  )
}

// 03 Every screen: a monitor with a scan line, plus a phone that blinks
export function ScreenIcon() {
  const reduce = useReducedMotion()
  return (
    <Frame>
      <rect x="2" y="6" width="20" height="14" rx="2" />
      <path d="M8 26 H16 M12 20 V26" />
      <rect x="24" y="11" width="6" height="11" rx="1.5" />

      <motion.path
        d="M5 9.5 H19"
        animate={
          reduce ? { opacity: 0.6 } : { y: [0, 7, 0], opacity: [0, 1, 0] }
        }
        transition={{ ...loop, duration: 2.4 }}
      />
      <motion.circle
        cx="27"
        cy="19"
        r="1"
        fill="currentColor"
        stroke="none"
        animate={reduce ? undefined : { opacity: [0.2, 1, 0.2] }}
        transition={{ ...loop, duration: 1.6 }}
      />
    </Frame>
  )
}

// 04 Kept tidy: three checkmarks that tick off one after another
export function TidyIcon() {
  const reduce = useReducedMotion()
  return (
    <Frame>
      {[8, 16, 24].map((y, i) => (
        <g key={y}>
          <motion.path
            d={`M4 ${y} l2.2 2.2 L10 ${y - 3.4}`}
            animate={reduce ? undefined : { pathLength: [0, 1, 1, 0] }}
            transition={{
              ...loop,
              duration: 3.2,
              times: [0, 0.25, 0.8, 1],
              delay: i * 0.4,
            }}
          />
          <path d={`M14 ${y} H28`} opacity="0.55" />
        </g>
      ))}
    </Frame>
  )
}