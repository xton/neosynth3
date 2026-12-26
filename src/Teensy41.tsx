import { Fragment } from "react"
import type { ChipProps } from "tscircuit"

/**
 * Teensy 4.1, top view, USB end at -X.
 * Geometry: XenGi/teensy.pretty, header rows cross-checked against
 * PaulStoffregen/O_C_T41.
 *
 * USB_DM / USB_DP land on the small USB *device* pads on the Teensy's underside,
 * right behind its micro-USB connector. Do NOT confuse them with the 5-pin USB
 * *host* header (also labelled D+/D-), which cannot be used for programming.
 */
const bottomRow = ["GND1", "P0", "P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8", "P9", "P10", "P11", "P12",
  "V3_3B", "P24", "P25", "P26", "P27", "P28", "P29", "P30", "P31", "P32"]
const topRow = ["VIN", "GND2", "V3_3", "P23", "P22", "P21", "P20", "P19", "P18", "P17", "P16", "P15", "P14",
  "P13", "GND3", "P41", "P40", "P39", "P38", "P37", "P36", "P35", "P34", "P33"]

const labels = [...bottomRow, ...topRow, "USB_DM", "USB_DP", "PROGRAM"]
export const teensyPinLabels = Object.fromEntries(labels.map((l, i) => [`pin${i + 1}`, [l]]))

const rowX = (i: number) => -29.21 + 2.54 * i

export const Teensy41 = (props: ChipProps<any>) => (
  <chip
    manufacturerPartNumber="TEENSY 4.1"
    pinLabels={teensyPinLabels as any}
    pinAttributes={{ VIN: { requiresPower: true }, V3_3: { providesPower: true } } as any}
    doNotPlace
    footprint={
      <footprint>
        {bottomRow.map((_, i) => (
          <Fragment key={`b${i}`}><platedhole portHints={[`pin${i + 1}`]} pcbX={rowX(i)} pcbY={-7.62}
            shape="circle" holeDiameter={1.1} outerDiameter={1.6} /></Fragment>
        ))}
        {topRow.map((_, i) => (
          <Fragment key={`t${i}`}><platedhole portHints={[`pin${i + 25}`]} pcbX={rowX(i)} pcbY={7.62}
            shape="circle" holeDiameter={1.1} outerDiameter={1.6} /></Fragment>
        ))}
        <platedhole portHints={["pin49"]} pcbX={-28.48} pcbY={1.27} shape="circle" holeDiameter={0.8} outerDiameter={1.3} />
        <platedhole portHints={["pin50"]} pcbX={-28.48} pcbY={-1.27} shape="circle" holeDiameter={0.8} outerDiameter={1.3} />
        <platedhole portHints={["pin51"]} pcbX={16.51} pcbY={2.54} shape="circle" holeDiameter={1.1} outerDiameter={1.6} />
        <silkscreenrect pcbX={0} pcbY={0} width={60.96} height={17.78} strokeWidth={0.15} />
        <silkscreentext text="USB" pcbX={-25} pcbY={0} fontSize={1} />
      </footprint>
    }
    {...props}
  />
)
