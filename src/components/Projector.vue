<script setup>
defineProps({
  x: Number,
  y: Number,
  rot: Number,
  s: Number,
  label: String,
  no: String,
  registerReel: Function,
})

const reels = [
  { x: -327, y: -151, tilt: -8 },
  { x: -158, y: -159, tilt: 13 },
]
</script>

<template>
  <g :transform="`translate(${x} ${y}) rotate(${rot}) scale(${s})`"
    aria-hidden="true" color="#353332" stroke="currentColor" fill="#fffdf8"
    stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    <!-- The base, housing and inset panel share a slight upward slant. -->
    <path d="M-411 68 L-85 68 L-86 96 Q-86 109 -98 109 Q-247 112 -399 109 Q-410 109 -410 97 Z" />
    <path d="M-402 -104 Q-263 -114 -99 -111 Q-78 -110 -79 -82
      L-76 53 Q-75 79 -103 81 Q-242 91 -390 85 Q-417 84 -418 61
      L-424 -72 Q-425 -101 -402 -104 Z" />
    <path d="M-371 -63 Q-249 -74 -128 -70 Q-120 -70 -120 -57 L-117 32
      Q-117 44 -132 45 Q-258 53 -368 49 Q-379 49 -379 36 L-382 -50 Q-382 -62 -371 -63 Z"
      stroke-width="5" />
    <path d="M-408 -37 Q-415 -91 -391 -90 M-405 9 L-402 65 M-95 -80 Q-87 -41 -93 20
      M-361 -50 L-284 -55 M-256 -55 Q-213 -59 -163 -56" fill="none" stroke-width="3.5" />
    <g v-if="!rot">
      <text x="-250" y="6" text-anchor="middle" transform="rotate(-2 -250 6)"
        stroke="none" fill="currentColor" font-size="41" font-weight="600"
        font-family="Chalkboard SE, Comic Sans MS, cursive">{{ label }}</text>
      <path d="M-360 28 q1 -10 10 -9 q9 2 7 11 q-2 9 -10 7 q-8 -1 -7 -9 Z
        M-330 27 q0 -10 10 -9 q8 1 7 11 q-2 8 -10 7 q-8 0 -7 -9 Z
        M-191 18 L-139 16 L-141 30 L-185 32 Z" stroke-width="5" />
    </g>
    <text v-else transform="translate(-248 -10) rotate(90)" text-anchor="middle" y="26"
      fill="currentColor" stroke="none" font-size="74" class="svg-sans" font-weight="600">{{ no }}</text>

    <g v-for="(reel, i) in reels" :key="i" :transform="`translate(${reel.x} ${reel.y}) rotate(${reel.tilt})`">
      <g :ref="registerReel(i)">
        <path d="M-76 2 C-79 -41 -45 -75 -3 -76 C44 -80 74 -44 76 -3
          C80 38 44 77 2 75 C-43 77 -75 47 -76 2 Z" />
        <g fill="currentColor" stroke="none">
          <path d="M-20 1 Q-19 -19 0 -21 Q20 -21 21 -1 Q21 19 1 21 Q-19 21 -20 1 Z" />
          <path v-for="j in 7" :key="j" :transform="`rotate(${j * 360 / 7})`"
            d="M-13 -48 Q-12 -63 1 -62 Q15 -60 13 -46 Q12 -34 -2 -35 Q-15 -36 -13 -48 Z" />
        </g>
      </g>
    </g>

    <path d="M-79 -35 L-59 -38 L-57 33 L-77 37 Z" fill="currentColor" />
    <path d="M-57 -36 Q-37 -72 -10 -94 Q2 -104 4 -78 Q13 4 5 80 Q3 105 -9 93
      Q-39 62 -57 34 Z" />
    <path d="M-7 -86 Q-33 10 -6 90 M-67 -24 L-66 16" stroke-width="4" fill="none" />
    <path :transform="rot ? 'scale(.65)' : undefined" d="M24 -40 Q46 -60 68 -87 M31 -16 L56 -26 M32 9 L72 13
      M29 29 L52 41 M22 48 Q39 66 64 84" fill="none" />
  </g>
</template>
