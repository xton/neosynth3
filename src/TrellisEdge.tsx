import { Fragment } from "react"
import type { ChipProps } from "tscircuit"

/**
 * Solder fingers mating with the TOP edge of an upright Adafruit 3954 NeoTrellis.
 * From Adafruit's Eagle file: 5 fingers, 1.27 x 5.08 mm, 2.54 mm pitch.
 * The tile's fingers are on its BACK, so these are on our bottom layer.
 * Pin 1 (INT) is on the LEFT when viewed from the front (key side).
 * Origin = our board edge; fingers extend up into our board.
 */
const pinLabels = { pin1: ["INT"], pin2: ["VIN"], pin3: ["GND"], pin4: ["SCL"], pin5: ["SDA"] } as const

export const TrellisEdge = (props: ChipProps<typeof pinLabels>) => (
  <chip
    pinLabels={pinLabels}
    doNotPlace
    footprint={
      <footprint>
        {[1, 2, 3, 4, 5].map((n) => (
          <Fragment key={n}><smtpad portHints={[`pin${n}`]} layer="bottom" shape="rect"
            pcbX={(n - 3) * 2.54} pcbY={2.84} width={1.27} height={5.08} /></Fragment>
        ))}
      </footprint>
    }
    {...props}
  />
)
