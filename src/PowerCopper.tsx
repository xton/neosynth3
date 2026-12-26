import { Fragment } from "react"

/**
 * Hand-drawn power copper. The autorouter alone necks the battery path to 0.12 mm,
 * which DRC does not flag. Sized (IPC-2221, 20 C rise, 0.5 oz inner copper):
 * VBAT/VSYS 4 A -> 8 mm inner, 5 V rails 2 A -> 3 mm inner.
 *   inner1 = unbroken GND, inner2 = split power, top = local pours + via groups
 */
type Pt = [number, number]
const Pour = ({ net, layer, pts }: { net: string; layer: "top" | "bottom" | "inner1" | "inner2"; pts: Pt[] }) => (
  <copperpour connectsTo={`net.${net}`} layer={layer} unbroken useThermalReliefs={false} clearance="0.15mm" boardEdgeMargin="0mm"
    outline={pts.map(([x, y]) => ({ x, y }))} />
)
const Vias = ({ net, pts }: { net: string; pts: Pt[] }) => (
  <>
    {pts.map(([x, y]) => (
      <Fragment key={`${x},${y}`}>
        <via pcbX={x} pcbY={y} fromLayer="top" toLayer="bottom" holeDiameter="0.3mm" outerDiameter="0.45mm" connectsTo={`net.${net}`} tented />
      </Fragment>
    ))}
  </>
)

const BoostCopper = ({ id, out, x, y }: { id: number; out: string; x: number; y: number }) => {
  const r = (pts: Pt[]): Pt[] => pts.map(([a, b]) => [+(x + a).toFixed(3), +(y + b).toFixed(3)])
  return (
    <>
      <Pour net={`LX${id}`} layer="top" pts={r([[0.42, 0.13], [1.9, 0.13], [1.9, -4.2], [0.4, -4.2], [0.4, -1.85], [1.2, -1.85], [1.2, -0.13], [0.42, -0.13]])} />
      <Pour net="GND" layer="top" pts={r([[-0.22, -0.36], [1.0, -0.36], [1.0, -1.65], [-0.22, -1.65]])} />
      <Vias net="GND" pts={r([[0.03, -0.62], [0.03, -1.35], [0.72, -1.35]])} />
      <Pour net="VSYS" layer="top" pts={r([[-4, 0.3], [-1.6, 0.3], [-1.6, -0.36], [-0.42, -0.36], [-0.42, -4.25], [-2.1, -4.25], [-2.1, -1.1], [-4, -1.1]])} />
      <Vias net="VSYS" pts={r([[-1.7, -0.7], [-1.7, -1.4], [-1.0, -1.4], [-1.75, -2.1], [-1.75, -2.8]])} />
      <Pour net={out} layer="top" pts={r([[0.42, 0.36], [7.8, 0.36], [7.8, 2.6], [0.85, 2.6], [0.85, 0.9], [0.42, 0.9]])} />
      <Vias net={out} pts={r([[3.4, 2.15], [4.4, 2.15], [5.4, 2.15], [6.4, 2.15], [7.3, 2.15]])} />
      <Pour net="GND" layer="top" pts={r([[2.2, -0.2], [7.8, -0.2], [7.8, -2.1], [2.2, -2.1]])} />
      <Vias net="GND" pts={r([[3, -1.75], [4, -1.75], [5, -1.75], [6, -1.75], [7, -1.75]])} />
    </>
  )
}

/** GND vias at the four corners of a QFN thermal pad, outside the pad itself. */
const ThermalCorners = ({ x, y, d }: { x: number; y: number; d: number }) => (
  <>
    {([[1, 1], [1, -1], [-1, -1], [-1, 1]] as Pt[]).map(([sx, sy]) => (
      <Fragment key={`${sx}${sy}`}>
        <Pour net="GND" layer="top" pts={([[0.55, 0.7], [d - 0.25, d - 0.22], [d - 0.22, d + 0.24], [d + 0.24, d + 0.24], [d + 0.24, d - 0.22], [d - 0.22, d - 0.25], [0.7, 0.55]] as Pt[])
          .map(([a, b]) => [+(x + sx * a).toFixed(3), +(y + sy * b).toFixed(3)] as Pt)} />
        <Vias net="GND" pts={[[+(x + sx * d).toFixed(3), +(y + sy * d).toFixed(3)]]} />
      </Fragment>
    ))}
  </>
)

export const PowerCopper = () => (
  <>
    <copperpour connectsTo="net.GND" layer="inner1" unbroken clearance="0.2mm" boardEdgeMargin="0.3mm" />
    <copperpour connectsTo="net.GND" layer="bottom" clearance="0.2mm" boardEdgeMargin="0.3mm" />

    {/* inner2 power split */}
    <Pour net="VBAT" layer="inner2" pts={[[7, 26.2], [29, 26.2], [29, 30.8], [21.8, 30.8], [21.8, 64.2], [16, 64.2], [16, 67], [12.3, 67], [12.3, 64.5], [9.7, 62], [7, 40]]} />
    <Pour net="VSYS" layer="inner2" pts={[[18.5, 64.7], [22.4, 64.7], [22.4, 54.9], [28.7, 54.9], [28.7, 63.2], [36.7, 63.2], [36.7, 54.9], [42.4, 54.9], [42.4, 63.2], [46, 63.2], [46, 71], [24.3, 71], [24.3, 67.6], [18.5, 67.6]]} />
    <Pour net="V5_SYS" layer="inner2" pts={[[29.6, 62.7], [36.2, 62.7], [36.2, 54.4], [37.7, 54.4], [37.7, 19], [36.6, 18], [36.6, 4.6], [-0.5, 4.6], [-0.5, 6.9], [-16, 6.9], [-16, 0.5], [-37, 0.5], [-37, 9], [-1.5, 9], [-1.5, 38], [6.4, 38], [6.4, 9], [29.6, 9]]} />
    <Pour net="V5_AUD" layer="inner2" pts={[[43, 62.7], [48.6, 62.7], [48.6, 54], [47, 54], [47, 0.5], [-15.5, 0.5], [-15.5, 6.4], [-1, 6.4], [-1, 4.1], [39.9, 4.1], [39.9, 18], [38.2, 19], [38.2, 53.9], [43, 53.9]]} />

    {/* battery in: XT30 -> fuse -> VBAT plane */}
    <Pour net="BAT_RAW" layer="top" pts={[[25.2, 18.2], [27.8, 18.2], [28.6, 25.3], [26.4, 25.3], [25.2, 20.4]]} />
    <Pour net="VBAT" layer="top" pts={[[26.4, 26.7], [28.6, 26.7], [28.6, 30.3], [26.4, 30.3]]} />
    <Vias net="VBAT" pts={[[26.8, 29.2], [27.5, 29.2], [28.2, 29.2], [26.8, 29.9], [27.5, 29.9], [28.2, 29.9]]} />

    {/* charger: BAT and OUT pins */}
    <Pour net="VBAT" layer="top" pts={[[13.2, 66.4], [15.92, 66.4], [15.92, 65.6], [14.9, 65.6], [14.9, 62.7], [13.9, 62.7], [13.2, 64.3]]} />
    <Vias net="VBAT" pts={[[13.6, 66], [14.3, 66], [13.6, 65.2], [14.4, 65.2], [14.4, 64.5]]} />
    <Pour net="VSYS" layer="top" pts={[[19.1, 65.62], [24, 65.62], [24, 67.2], [20.5, 67.2], [20.5, 66.4], [19.1, 66.4]]} />
    <Vias net="VSYS" pts={[[20.3, 66], [21, 66], [20.95, 66.8], [23.65, 66], [23.65, 66.8]]} />

    <BoostCopper id={1} out="V5_SYS" x={27} y={59.5} />
    <BoostCopper id={2} out="V5_AUD" x={40} y={59.5} />

    {/* USB 5 V: both connector pads -> charger input */}
    <Pour net="VBUS" layer="inner2" pts={[[3, 66.5], [11.8, 66.5], [11.8, 67.5], [18, 67.5], [18, 68.1], [20.3, 68.1], [20.3, 71], [11.3, 71], [11.3, 67.95], [3, 67.95]]} />
    {[3.6, 8.4].map((x) => (
      <Fragment key={`${x}`}>
        <Pour net="VBUS" layer="top" pts={[[x - 0.25, 66.75], [x + 0.25, 66.75], [x + 0.25, 68.7], [x - 0.25, 68.7]]} />
        <Vias net="VBUS" pts={[[x, 67.7], [x, 67.05]]} />
      </Fragment>
    ))}
    <Pour net="VBUS" layer="top" pts={[[18.13, 67.3], [18.37, 67.3], [18.37, 68.1], [20, 69.3], [20, 71.4], [19.2, 71.4], [18.6, 70.5], [18.6, 69.2], [18.13, 68.6]]} />
    <Vias net="VBUS" pts={[[18.95, 69.25], [18.95, 69.95], [19.65, 69.5]]} />

    {/* speaker: OUTN on top, OUTP on the bottom layer */}
    <Pour net="SPK_N" layer="top" pts={[[-7.87, 6], [-7.63, 6], [-7.63, 7.7], [-19.2, 7.7], [-19.2, 7], [-7.87, 7]]} />
    <Pour net="SPK_P" layer="top" pts={[[-7.37, 6], [-7.13, 6], [-7.13, 6.75], [-5.7, 7.2], [-5.7, 8.3], [-7.37, 8.3]]} />
    <Vias net="SPK_P" pts={[[-6.95, 7.35], [-6.2, 7.4], [-6.95, 8], [-6.2, 8.05]]} />
    <Pour net="SPK_P" layer="bottom" pts={[[-22.4, 7], [-5.7, 7], [-5.7, 8.4], [-22.4, 8.4]]} />
    <Pour net="SPK_P" layer="top" pts={[[-22.4, 6.3], [-20.8, 6.3], [-20.8, 8.4], [-22.4, 8.4]]} />
    <Vias net="SPK_P" pts={[[-22, 7.3], [-22, 8]]} />

    {/* a ground via of their own for the button pads */}
    {[11, 25, 39, 53].map((x) => (
      <Fragment key={`${x}`}>
        <Pour net="GND" layer="top" pts={[[x - 0.35, 25.8], [x + 0.35, 25.8], [x + 0.35, 27.3], [x - 0.35, 27.3]]} />
        <Vias net="GND" pts={[[x, 26.15]]} />
      </Fragment>
    ))}

    {/* speaker amp */}
    <Pour net="V5_AUD" layer="top" pts={[[-6.4, 4.78], [-5, 4.78], [-5, 3.9], [-3.98, 3.9], [-3.98, 7], [-5.3, 7], [-5.3, 5.6], [-6.4, 5.6]]} />
    <Vias net="V5_AUD" pts={[[-5.2, 5.2], [-4.45, 5.2]]} />
    <Pour net="V5_AUD" layer="top" pts={[[-12.5, 5.3], [-10.85, 5.3], [-10.85, 6.4], [-12.5, 6.4]]} />
    <Vias net="V5_AUD" pts={[[-11.1, 5.55], [-11.1, 6.1]]} />

    {/* Trellis VIN fingers + LED bulk cap up to the V5_SYS plane */}
    {[-32.54, 27.46].map((x) => (
      <Fragment key={`${x}`}>
        <Pour net="V5_SYS" layer="bottom" pts={[[x - 0.6, 5], [x + 0.6, 5], [x + 0.6, 7.6], [x - 0.6, 7.6]]} />
        <Vias net="V5_SYS" pts={[[x - 0.3, 6.1], [x + 0.3, 6.6], [x - 0.3, 7.1]]} />
      </Fragment>
    ))}
    <Pour net="V5_SYS" layer="top" pts={[[22.5, 3.2], [24.2, 3.2], [24.2, 7.4], [22.5, 7.4]]} />
    <Vias net="V5_SYS" pts={[[22.9, 6.4], [23.7, 6.4], [22.9, 7.05], [23.7, 7.05]]} />

    <ThermalCorners x={17.5} y={66} d={1.3} />
    {/* codec: no room for vias outside its pad, so the solderable pad is shortened and vias sit beside it under mask */}
    <Pour net="GND" layer="top" pts={[[53.8, 56.55], [55.2, 56.55], [55.2, 58.45], [53.8, 58.45]]} />
    <Vias net="GND" pts={[[54.1, 56.77], [54.9, 56.77], [54.1, 58.23], [54.9, 58.23]]} />
    {/* ground pins straight into the thermal pads, so they need no vias of their own */}
    <Pour net="GND" layer="top" pts={[[-8.35, 3.1], [-7.65, 3.1], [-7.65, 4.1], [-8.35, 4.1]]} />
    <Pour net="GND" layer="top" pts={[[-8.35, 5.3], [-8.15, 5.3], [-8.15, 6.3], [-8.35, 6.3]]} />
    <Pour net="GND" layer="top" pts={[[-9.6, 4.35], [-8.6, 4.35], [-8.6, 4.55], [-9.6, 4.55]]} />
    <Pour net="GND" layer="top" pts={[[15.9, 65.15], [16.8, 65.15], [16.8, 65.35], [15.9, 65.35]]} />
    <Pour net="GND" layer="top" pts={[[18.15, 64.4], [18.35, 64.4], [18.35, 65.3], [18.15, 65.3]]} />
    <ThermalCorners x={-8} y={4.7} d={1.25} />
  </>
)
