// Geometrie van projector en film voor de beschikbare ruimte.
// column: vaste linkerkolom, de film slingert omhoog de projector in.
// bar: vaste balk onderaan op kleine schermen, de film loopt van rechts binnen.
const f = (n) => n.toFixed(1)

// Midpoint of the projector foot in Projector.vue, before scaling or rotation.
const foot = [-248, 70]

export function buildRig(kind, w, h) {
  if (kind === 'column') {
    const W = 300
    const H = Math.max(600, (W * h) / w)
    const s = 0.5
    const lx = 262
    const ly = 250
    const center = lx + foot[0] * s
    const entryY = ly + foot[1] * s
    // Keep the strip vertical through the slot. Anchor the bends to the
    // projector so resizing the window only changes the length of the tail.
    // Keep the active frame and its neighbour straight as they pass the gate.
    const neck = entryY + 202
    const points = [[center, neck]]
    for (let y = neck + 200, side = 1; y < H + 330; y += 266, side *= -1) {
      const amplitude = points.length === 1 ? 30 : 42
      points.push([center + side * amplitude, y])
    }
    // Transport measures distance from the lower end towards the projector.
    const [startX, startY] = points.pop()
    let film = `M ${startX} ${startY}`
    let previousX = startX
    let previousY = startY
    for (const [x, y] of points.reverse()) {
      const handle = (previousY - y) * 0.4
      film += ` C ${previousX} ${f(previousY - handle)}, ${x} ${f(y + handle)}, ${x} ${y}`
      previousX = x
      previousY = y
    }
    film += ` L ${center} ${entryY}`
    return {
      name: 'column',
      vb: [W, H],
      film,
      k: 0.79,
      orient: 'cine',
      gateBack: 104,
      projector: { x: lx, y: ly, rot: 0, s },
      beam: [
        [lx + 2, ly - 11],
        [W + 150, ly - 190],
        [W + 150, ly + 250],
        [lx + 2, ly + 11],
      ],
    }
  }

  // Mobiel: de projector staat linksonder op zijn zij, de lens omhoog en iets naar rechts gekanteld,
  // zodat het licht naar het midden van het scherm wijst en gelijkmatig over de breedte valt.
  // De film komt recht van rechts binnen en verdwijnt onder de behuizing.
  const H = 300
  const W = Math.max(600, (H * w) / h)
  const s = 0.5
  const tilt = 28
  const rot = tilt - 90
  const cos = Math.cos((rot * Math.PI) / 180)
  const sin = Math.sin((rot * Math.PI) / 180)
  // Zo ver naar rechts dat de achterste spoel (midden -327,-151, straal 76) net binnen de balk blijft.
  const px = 10 + s * (76 - (-327 * cos + 151 * sin))
  // De film blijft rond halve hoogte van de balk: de projector schuift mee met zijn voet.
  const py = H / 2 + 6 - s * (foot[0] * sin + foot[1] * cos)
  const rotP = ([x, y]) => [px + s * (x * cos - y * sin), py + s * (x * sin + y * cos)]
  const entry = rotP(foot)
  const filmY = entry[1]
  // Het uiteinde loopt een stukje door onder de schuine behuizing, zodat er geen hoek uitsteekt.
  const tuck = 22
  const film = `M ${f(W + 60)} ${f(filmY)} L ${f(entry[0] - tuck)} ${f(filmY)}`
  const lens = rotP([2, 0])
  return {
    name: 'bar',
    vb: [W, H],
    film,
    k: 0.95,
    orient: 'strip',
    gateBack: 160 + tuck,
    tilt,
    projector: { x: px, y: py, rot, s },
    beam: [
      [lens[0] - 6, lens[1]],
      [lens[0] - 120, -400],
      [lens[0] + 120, -400],
      [lens[0] + 6, lens[1]],
    ],
  }
}

// Kleur van het licht per rol: de lamp kleurt mee met wat er geprojecteerd wordt.
export const HUES = ['#ff8a3d', '#ff5f6d', '#c86bff', '#5b8cff', '#2fc4a8', '#ffb43d', '#ff5a1f']
