import { Fragment } from "react"
import { Teensy41 } from "./src/Teensy41"
import { PowerCopper } from "./src/PowerCopper"
import { TrellisEdge } from "./src/TrellisEdge"
import { BQ24074RGTR } from "./imports/BQ24074RGTR"
import { TPS61023DRLR } from "./imports/TPS61023DRLR"
import { MAX17048G_T10 } from "./imports/MAX17048G_T10"
import { MAX98357AETE_T } from "./imports/MAX98357AETE_T"
import { SGTL5000XNLA3R2 } from "./imports/SGTL5000XNLA3R2"
import { TPTLV70018DDCR } from "./imports/TPTLV70018DDCR"
import { USBLC6_2SC6 } from "./imports/USBLC6_2SC6"
import { FTC252010S1R0MBCA } from "./imports/FTC252010S1R0MBCA"
import { A_2N7002 } from "./imports/A_2N7002"
import { MSK12C02 } from "./imports/MSK12C02"
import { XT30PW_M30_G_Y } from "./imports/XT30PW_M30_G_Y"
import { PJ_320D } from "./imports/PJ_320D"
import { B2B_PH_SM4_TB_LF__SN_ } from "./imports/B2B_PH_SM4_TB_LF__SN_"
import { PEC11R_4015F_S0024 } from "./imports/PEC11R_4015F_S0024"
import { TS_1187A_B_A_B } from "./imports/TS_1187A_B_A_B"

/**
 * PCB placement in mm: [x, y, rotation, layer]. Origin = middle of the Trellis joint;
 * +y points away from the key grid. SMT is all on the front (single-sided assembly).
 */
const POS: Record<string, [number, number, number?, ("top" | "bottom")?]> = {
  // top edge: USB-C, switch, headphones
  J_USB: [6, 70.75, 180], SW_PWR: [40, 71.95, 180], J_HP: [53, 69.1, -90],
  U_ESD: [6, 63, 270], R_CC1: [0.3, 67, 90], R_CC2: [11.9, 67, 90], R_CS1: [0.2, 64.5, 270], R_CS2: [11.2, 64.9, 270],
  // charger
  U_CHG: [17.5, 66], C_IN: [20.5, 70.8, 0], C_BAT: [13.45, 63.3, 180], C_SYS: [22.4, 65.6, 270],
  R_TS: [14, 69, 90], R_ISET: [15.5, 70.5, 90], R_TMR: [17, 70.5, 90], R_ILIM: [21, 68.4, 0],
  R_EN1: [18.4, 62.3, 90], Q_EN1: [17.5, 59, 180], R_FAST: [14.5, 59, 270],
  R_LED: [25.5, 71, 90], LED_CHG: [25.5, 74, 180],
  // 5 V boosts
  U_BST1: [27, 59.5, 180], U_BST2: [40, 59.5, 180],
  // headphone codec + 1.8 V
  U_HP: [54.5, 57.5, 90], C_VAG: [58.5, 57.5, 90], C_HA: [50.6, 59, 90], C_HB: [50.2, 55.3, 90], C_HD: [54.5, 61.2, 0], R_DET: [58.5, 61, 90],
  U_1V8: [29, 67.5], C_1I: [31.8, 67.5, 90], C_1O: [26, 67.5, 90],
  // Teensy on the back; its USB end is on the left
  U_MCU: [29, 44, 180, "bottom"], C_MCU: [4.5, 39.6, 0], C_3V3: [11, 47.6, 0], R_MCK: [16, 48, 90], R_BCK: [19, 48, 90],
  R_SDA: [24, 48, 90], R_SCL: [26, 48, 90], R_PG: [38, 48, 90], R_ALR: [40, 48, 90], SW_PGM: [50, 44],
  // battery + gauge
  J_BAT: [29, 14.5, 0, "bottom"], F_BAT: [27.5, 26, 270], U_FG: [14, 41.5], C_FG: [10.6, 41.5, 90],
  R_PEN: [35, 67.5, 90],
  // speaker amp on the strip, next to the speaker cup
  U_AMP: [-8, 4.7], C_A1: [-3.8, 6.4, 0], C_A2: [-3.8, 4.2, 0], C_AUD: [-12.8, 4.7, 270], R_SD: [-3.8, 2.4, 180], J_SPK: [-20, 5.05],
  // front panel
  ENC1: [14, 15], ENC2: [44, 15], SW1: [8, 29], SW2: [22, 29], SW3: [36, 29], SW4: [50, 29],
  J_TRL: [-30, 0], J_TRR: [30, 0], C_LED: [21.9, 4, 180], J_OLED: [29, 33.4, 0, "bottom"],
}
const at = (name: string) => {
  const [pcbX, pcbY, pcbRotation = 0, layer = "top"] = POS[name] ?? [0, 0]
  return { pcbX, pcbY, pcbRotation, layer }
}

type P = { name: string; a: string; b: string; x: number; y: number; sheet: string; fp?: string; h?: boolean }
/** Vertical by default (pin1 = a = top); h = horizontal (pin1 = left). */
const R = ({ r, name, a, b, x, y, sheet, fp = "0402", h }: P & { r: string }) => (
  <resistor {...at(name)} name={name} resistance={r} footprint={fp} schSheetName={sheet} schX={x} schY={y}
    schRotation={h ? 0 : 270} connections={{ pin1: a, pin2: b }} />
)
const C = ({ c, name, a, b = "net.GND", x, y, sheet, fp = "0402", h }: Omit<P, "b"> & { c: string; b?: string }) => (
  <capacitor {...at(name)} name={name} capacitance={c} footprint={fp} schSheetName={sheet} schX={x} schY={y}
    schRotation={h ? 0 : 270} connections={{ pin1: a, pin2: b }} />
)

/** 5 V boost: 0.595 V * (1 + 732k/100k) = 4.95 V. True load disconnect when EN is low. */
const Boost = ({ id, out, x, y }: { id: number; out: string; x: number; y: number }) => {
  const s = "Power"
  const [bx, by] = POS[`U_BST${id}`]
  POS[`L${id}`] = [bx, by - 3.2, 0]
  POS[`C_BI${id}`] = [bx - 3.2, by - 1.2, -90]
  POS[`R_FT${id}`] = [bx + 0.6, by + 2.6, 180]
  POS[`R_FB${id}`] = [bx - 2, by + 2.3, 90]
  POS[`C_BO${id}A`] = [bx + 3, by + 0.2, 270]
  POS[`C_BO${id}B`] = [bx + 5, by + 0.2, 270]
  POS[`C_BO${id}C`] = [bx + 7, by + 0.2, 270]
  return (
    <>
      <TPS61023DRLR {...at(`U_BST${id}`)} name={`U_BST${id}`} schSheetName={s} schX={x} schY={y}
        schPinArrangement={{
          leftSide: { pins: ["VIN", "EN", "GND"], direction: "top-to-bottom" },
          rightSide: { pins: ["SW", "VOUT", "FB"], direction: "top-to-bottom" },
        }}
        connections={{ VIN: "net.VSYS", EN: "net.PWR_EN", GND: "net.GND", SW: `net.LX${id}`, VOUT: out, FB: `net.FB${id}` }} />
      <FTC252010S1R0MBCA {...at(`L${id}`)} name={`L${id}`} schSheetName={s} schX={x} schY={y + 1.6}
        connections={{ pin1: "net.VSYS", pin2: `net.LX${id}` } as any} />
      <C name={`C_BI${id}`} c="10uF" fp="0805" a="net.VSYS" x={x - 3} y={y} sheet={s} />
      <R name={`R_FT${id}`} r="732k" a={out} b={`net.FB${id}`} x={x + 3} y={y + 0.8} sheet={s} />
      <R name={`R_FB${id}`} r="100k" a={`net.FB${id}`} b="net.GND" x={x + 3} y={y - 1} sheet={s} />
      <C name={`C_BO${id}A`} c="22uF" fp="0805" a={out} x={x + 4.5} y={y} sheet={s} />
      <C name={`C_BO${id}B`} c="22uF" fp="0805" a={out} x={x + 5.7} y={y} sheet={s} />
      <C name={`C_BO${id}C`} c="22uF" fp="0805" a={out} x={x + 6.9} y={y} sheet={s} />
    </>
  )
}

/** I2S class-D amp, +12 dB, mono: 634k into SD_MODE from 3.3 V selects (L+R)/2; low = muted. */
const Amp = ({ x, y }: { x: number; y: number }) => {
  const s = "Audio"
  return (
    <>
      <MAX98357AETE_T {...at("U_AMP")} name="U_AMP" schSheetName={s} schX={x} schY={y}
        schPinArrangement={{
          leftSide: { pins: ["VDD1", "VDD2", "BCLK", "LRCLK", "DIN", "N_SD_MODE"], direction: "top-to-bottom" },
          rightSide: { pins: ["OUTP", "OUTN", "GAIN_SLOT", "GND1", "GND2", "GND3", "EP"], direction: "top-to-bottom" },
        }}
        connections={{
          VDD1: "net.V5_AUD", VDD2: "net.V5_AUD", BCLK: "net.I2S_BCLK", LRCLK: "net.I2S_LRCLK", DIN: "net.I2S_DATA",
          N_SD_MODE: "net.AMP_SD", OUTP: "net.SPK_P", OUTN: "net.SPK_N",
          GAIN_SLOT: "net.GND", GND1: "net.GND", GND2: "net.GND", GND3: "net.GND", EP: "net.GND",
        }} />
      <C name="C_A1" c="10uF" fp="0805" a="net.V5_AUD" x={x - 4} y={y} sheet={s} />
      <C name="C_A2" c="100nF" a="net.V5_AUD" x={x - 5.2} y={y} sheet={s} />
      <C name="C_AUD" c="100uF" fp="1210" a="net.V5_AUD" x={x - 6.4} y={y} sheet={s} />
      <R name="R_SD" r="634k" a="net.AMP_EN" b="net.AMP_SD" x={x - 5} y={y - 3} sheet={s} h />
      <B2B_PH_SM4_TB_LF__SN_ {...at("J_SPK")} name="J_SPK" schSheetName={s} schX={x + 5} schY={y + 0.3}
        schPinArrangement={{ leftSide: { pins: ["pin1", "pin2"], direction: "top-to-bottom" }, rightSide: { pins: ["pin3", "pin4"], direction: "top-to-bottom" } }}
        connections={{ pin1: "net.SPK_N", pin2: "net.SPK_P", pin3: "net.GND", pin4: "net.GND" }} />
    </>
  )
}

/** Contacts taken diagonally: diagonals are always opposite sides of a 4-pad tact switch. */
const Button = ({ name, net, x, y, sheet }: { name: string; net: string; x: number; y: number; sheet: string }) => (
  <TS_1187A_B_A_B {...at(name)} name={name} schSheetName={sheet} schX={x} schY={y}
    schPinArrangement={{ leftSide: { pins: ["A", "B"], direction: "top-to-bottom" }, rightSide: { pins: ["C", "D"], direction: "top-to-bottom" } }}
    connections={{ A: net, D: "net.GND" }} />
)

const Encoder = ({ id, x, y }: { id: number; x: number; y: number }) => (
  <PEC11R_4015F_S0024 {...at(`ENC${id}`)} name={`ENC${id}`} schSheetName="Controls" schX={x} schY={y} doNotPlace
    schPinArrangement={{ leftSide: { pins: ["A", "B", "pin1"], direction: "top-to-bottom" }, rightSide: { pins: ["C", "pin2", "MT1", "MT2"], direction: "top-to-bottom" } }}
    connections={{ A: `net.ENC${id}_A`, B: `net.ENC${id}_B`, pin1: `net.ENC${id}_SW`, C: "net.GND", pin2: "net.GND", MT1: "net.GND", MT2: "net.GND" }} />
)

export default () => (
  <board layers={4} routeRemaining defaultTraceWidth="0.15mm" minTraceWidth="0.12mm" minBoardEdgeClearance="0.248mm" minViaHoleDiameter="0.3mm" minViaPadDiameter="0.45mm"
    outline={[{ x: -60, y: 0 }, { x: 60, y: 0 }, { x: 60, y: 76 }, { x: -2, y: 76 }, { x: -2, y: 9.5 }, { x: -60, y: 9.5 }]}>
    {[[-55, 5], [56.5, 6], [56.8, 30.5], [1.2, 29.5], [32.3, 73]].map(([x, y]) => (
      <Fragment key={`${x}`}><hole pcbX={x} pcbY={y} diameter="2.7mm" /></Fragment>
    ))}
    <schematicsheet name="Power" displayName="USB-C, charger, 5V rails" sheetIndex={0} sheetSize="ANSI_B" />
    <schematicsheet name="Audio" displayName="Speaker amps and headphone codec" sheetIndex={1} />
    <schematicsheet name="MCU" displayName="Teensy 4.1" sheetIndex={2} />
    <schematicsheet name="Controls" displayName="Trellis, display, controls" sheetIndex={3} />

    <net name="GND" isGroundNet nominalTraceWidth={0.25} />
    <net name="BAT_RAW" nominalTraceWidth={1.2} />
    <net name="LX1" nominalTraceWidth={0.8} />
    <net name="LX2" nominalTraceWidth={0.8} />
    <net name="SPK_P" nominalTraceWidth={0.5} />
    <net name="SPK_N" nominalTraceWidth={0.5} />
    <net name="HP_VGND" nominalTraceWidth={0.4} />
    <PowerCopper />
    <net name="VBUS" isPowerNet nominalTraceWidth={0.6} />
    <net name="VBAT" isPowerNet nominalTraceWidth={1.0} />
    <net name="VSYS" isPowerNet nominalTraceWidth={1.0} />
    <net name="V5_SYS" isPowerNet nominalTraceWidth={0.8} />
    <net name="V5_AUD" isPowerNet nominalTraceWidth={0.8} />
    <net name="V3_3" isPowerNet nominalTraceWidth={0.3} />
    <net name="V1_8" isPowerNet nominalTraceWidth={0.25} />

    {/* ---------- USB-C: power to charger, data to Teensy ---------- */}
    <connector {...at("J_USB")} allowOffBoard name="J_USB" standard="usb_c" schSheetName="Power" schWidth={1.57} schX={-18} schY={7}
      connections={{
        VBUS1: "net.VBUS", VBUS2: "net.VBUS", GND1: "net.GND", GND2: "net.GND",
        DP1: "net.USB_CP", DP2: "net.USB_CP", DM1: "net.USB_CM", DM2: "net.USB_CM",
        CC1: "net.CC1", CC2: "net.CC2", SHELL1: "net.GND", SHELL2: "net.GND",
      } as any} />
    <USBLC6_2SC6 {...at("U_ESD")} name="U_ESD" schSheetName="Power" schX={-11} schY={7}
      schPinArrangement={{ leftSide: { pins: ["IO11", "IO21", "GND"], direction: "top-to-bottom" }, rightSide: { pins: ["IO12", "IO22", "VBUS"], direction: "top-to-bottom" } }}
      connections={{ IO11: "net.USB_CP", IO12: "net.USB_DP", IO21: "net.USB_CM", IO22: "net.USB_DM", GND: "net.GND", VBUS: "net.VBUS" }} />
    <R name="R_CC1" r="5.1k" a="net.CC1" b="net.GND" x={-18} y={2} sheet="Power" />
    <R name="R_CC2" r="5.1k" a="net.CC2" b="net.GND" x={-16.5} y={2} sheet="Power" />
    {/* Teensy reads CC voltage to learn how much current the source offers */}
    <R name="R_CS1" r="10k" a="net.CC1" b="net.CC1_SENSE" x={-13} y={2.8} sheet="Power" h />
    <R name="R_CS2" r="10k" a="net.CC2" b="net.CC2_SENSE" x={-13} y={1.6} sheet="Power" h />

    {/* ---------- Charger / power path ---------- */}
    <BQ24074RGTR {...at("U_CHG")} name="U_CHG" schSheetName="Power" schX={0} schY={6}
      schPinArrangement={{
        leftSide: { pins: ["IN", "EN1", "EN2", "N_CE", "N_PGOOD", "N_CHG", "VSS", "EP"], direction: "top-to-bottom" },
        rightSide: { pins: ["OUT1", "OUT2", "BAT1", "BAT2", "TS", "ISET", "ILIM", "TMR", "ITERM"], direction: "top-to-bottom" },
      }}
      connections={{
        IN: "net.VBUS", EN1: "net.CHG_EN1", EN2: "net.CHG_FAST", N_CE: "net.GND", N_PGOOD: "net.N_PGOOD", N_CHG: "net.N_CHG",
        VSS: "net.GND", EP: "net.GND", OUT1: "net.VSYS", OUT2: "net.VSYS", BAT1: "net.VBAT", BAT2: "net.VBAT",
        TS: "net.CHG_TS", ISET: "net.CHG_ISET", ILIM: "net.CHG_ILIM", TMR: "net.CHG_TMR",
      }} />
    <C name="C_IN" c="4.7uF" fp="0805" a="net.VBUS" x={-5} y={7} sheet="Power" />
    <C name="C_SYS" c="22uF" fp="0805" a="net.VSYS" x={4.5} y={8} sheet="Power" />
    <C name="C_BAT" c="22uF" fp="0805" a="net.VBAT" x={6} y={8} sheet="Power" />
    <R name="R_TS" r="10k" a="net.CHG_TS" b="net.GND" x={4.5} y={4.5} sheet="Power" />
    <R name="R_ISET" r="1k" a="net.CHG_ISET" b="net.GND" x={6} y={4.5} sheet="Power" />
    <R name="R_ILIM" r="1.2k" a="net.CHG_ILIM" b="net.GND" x={7.5} y={4.5} sheet="Power" />
    <R name="R_TMR" r="68k" a="net.CHG_TMR" b="net.GND" x={9} y={4.5} sheet="Power" />
    {/* Default (Teensy off): EN1=1, EN2=0 -> 500 mA. CHG_FAST high: EN1=0, EN2=1 -> 1.3 A via ILIM */}
    <R name="R_EN1" r="100k" a="net.VSYS" b="net.CHG_EN1" x={-7.5} y={3} sheet="Power" />
    <A_2N7002 {...at("Q_EN1")} name="Q_EN1" schSheetName="Power" schX={-7.2} schY={0.6}
      schPinArrangement={{ leftSide: { pins: ["G"], direction: "top-to-bottom" }, rightSide: { pins: ["D", "S"], direction: "top-to-bottom" } }}
      connections={{ D: "net.CHG_EN1", G: "net.CHG_FAST", S: "net.GND" }} />
    <R name="R_FAST" r="100k" a="net.CHG_FAST" b="net.GND" x={-9.8} y={0} sheet="Power" />
    <R name="R_LED" r="2k" a="net.VSYS" b="net.LED_A" x={-3.5} y={3} sheet="Power" />
    <led {...at("LED_CHG")} name="LED_CHG" pinLabels={{ pin1: ["cathode"], pin2: ["anode"] }} supplierPartNumbers={{ jlcpcb: ["C965800"] }} color="orange" footprint="0603" schSheetName="Power" schX={-3.5} schY={0.9} schRotation={270}
      connections={{ anode: "net.LED_A", cathode: "net.N_CHG" }} />

    {/* ---------- Battery and gauge ---------- */}
    <XT30PW_M30_G_Y {...at("J_BAT")} name="J_BAT" schSheetName="Power" schX={17} schY={7} doNotPlace
      schPinArrangement={{ leftSide: { pins: ["_POS", "_NEG"], direction: "top-to-bottom" }, rightSide: { pins: ["pin3", "pin4"], direction: "top-to-bottom" } }}
      connections={{ _POS: "net.BAT_RAW", _NEG: "net.GND" }} />
    <fuse {...at("F_BAT")} name="F_BAT" supplierPartNumbers={{ jlcpcb: ["C57525"] }} currentRating="5A" voltageRating="32V" footprint="1206" schSheetName="Power" schX={13} schY={8.5} schRotation={270}
      connections={{ pin1: "net.VBAT", pin2: "net.BAT_RAW" }} />
    <MAX17048G_T10 {...at("U_FG")} name="U_FG" schSheetName="Power" schX={16} schY={2.5}
      schPinArrangement={{ leftSide: { pins: ["VDD", "CELL", "QSTRT", "CTG", "GND", "EP"], direction: "top-to-bottom" }, rightSide: { pins: ["SDA", "SCL", "N_ALRT"], direction: "top-to-bottom" } }}
      connections={{ VDD: "net.VBAT", CELL: "net.VBAT", QSTRT: "net.GND", CTG: "net.GND", GND: "net.GND", EP: "net.GND", SDA: "net.SDA", SCL: "net.SCL", N_ALRT: "net.N_ALRT" }} />
    <C name="C_FG" c="100nF" a="net.VBAT" x={12.5} y={2.5} sheet="Power" />

    {/* ---------- On/off: slide switch drives both boost enables ---------- */}
    <MSK12C02 {...at("SW_PWR")} name="SW_PWR" schSheetName="Power" schX={-16} schY={-6}
      schPinArrangement={{ leftSide: { pins: ["pin1", "pin3"], direction: "top-to-bottom" }, rightSide: { pins: ["pin2", "pin4"], direction: "top-to-bottom" } }}
      connections={{ pin1: "net.VSYS", pin2: "net.PWR_EN", pin3: "net.GND" }} />
    <R name="R_PEN" r="100k" a="net.PWR_EN" b="net.GND" x={-12.5} y={-6.5} sheet="Power" />
    <Boost id={1} out="net.V5_SYS" x={-5} y={-6} />
    <Boost id={2} out="net.V5_AUD" x={9.5} y={-6} />

    {/* ---------- Speaker amps ---------- */}
    <Amp x={-3} y={4} />

    {/* ---------- Headphone codec ---------- */}
    <SGTL5000XNLA3R2 {...at("U_HP")} name="U_HP" schSheetName="Audio" schX={-3} schY={-8}
      schPinArrangement={{
        leftSide: { pins: ["VDDA", "VDDIO", "VDDD", "SYS_MCLK", "I2S_SCLK", "I2S_LRCLK", "I2S_DIN", "CTRL_DATA", "CTRL_CLK", "I2S_DOUT"], direction: "top-to-bottom" },
        rightSide: { pins: ["HP_L", "HP_R", "HP_VGND", "VAG", "LINEOUT_L", "LINEOUT_R", "LINEIN_L", "LINEIN_R", "MIC", "MIC_BIAS", "EP"], direction: "top-to-bottom" },
      }}
      connections={{
        VDDA: "net.V3_3", VDDIO: "net.V3_3", VDDD: "net.V1_8", SYS_MCLK: "net.I2S_MCLK", I2S_SCLK: "net.I2S_BCLK",
        I2S_LRCLK: "net.I2S_LRCLK", I2S_DIN: "net.I2S_DATA", CTRL_DATA: "net.SDA", CTRL_CLK: "net.SCL",
        HP_L: "net.HP_L", HP_R: "net.HP_R", HP_VGND: "net.HP_VGND", VAG: "net.HP_VAG", EP: "net.GND",
      }} />
    <C name="C_HA" c="100nF" a="net.V3_3" x={-8} y={-7} sheet="Audio" />
    <C name="C_HB" c="10uF" fp="0805" a="net.V3_3" x={-9.2} y={-7} sheet="Audio" />
    <C name="C_HD" c="100nF" a="net.V1_8" x={-10.4} y={-7} sheet="Audio" />
    <C name="C_VAG" c="100nF" a="net.HP_VAG" x={2.5} y={-9.5} sheet="Audio" />
    {/* Capless output: jack sleeve is HP_VGND, which must never touch GND */}
    <PJ_320D {...at("J_HP")} allowOffBoard name="J_HP" schSheetName="Audio" schX={7} schY={-7}
      schPinArrangement={{ leftSide: { pins: ["pin4", "pin3", "pin2", "pin1"], direction: "top-to-bottom" } }}
      connections={{ pin4: "net.HP_L", pin3: "net.HP_R", pin2: "net.HP_DET", pin1: "net.HP_VGND" }} />
    {/* No plug: HP_DET = 3.3 V. Plug: sleeve shorts ring2 to HP_VGND, so <= 1.65 V */}
    <R name="R_DET" r="100k" a="net.V3_3" b="net.HP_DET" x={4} y={-3.5} sheet="Audio" />
    <TPTLV70018DDCR {...at("U_1V8")} name="U_1V8" schSheetName="Audio" schX={9} schY={-1.5}
      schPinArrangement={{ leftSide: { pins: ["VIN", "EN", "GND"], direction: "top-to-bottom" }, rightSide: { pins: ["VOUT", "NC"], direction: "top-to-bottom" } }}
      connections={{ VIN: "net.V3_3", EN: "net.V3_3", GND: "net.GND", VOUT: "net.V1_8" }} />
    <C name="C_1I" c="1uF" a="net.V3_3" x={6.3} y={-1.5} sheet="Audio" />
    <C name="C_1O" c="1uF" a="net.V1_8" x={11.7} y={-1.5} sheet="Audio" />

    {/* ---------- Teensy ---------- */}
    <Teensy41 {...at("U_MCU")} name="U_MCU" schSheetName="MCU" schX={0} schY={0} schWidth={2.15}
      schPinArrangement={{
        leftSide: { pins: ["VIN", "V3_3", "V3_3B", "GND1", "GND2", "GND3", "USB_DP", "USB_DM", "PROGRAM", "P23", "P21", "P20", "P7", "P18", "P19", "P17", "P16", "P22", "P14", "P41", "P15", "P28", "P29", "P38", "P39"], direction: "top-to-bottom" },
        rightSide: { pins: ["P2", "P3", "P4", "P5", "P6", "P9", "P10", "P11", "P12", "P24", "P0", "P1", "P8", "P13", "P25", "P26", "P27", "P30", "P31", "P32", "P33", "P34", "P35", "P36", "P37", "P40"], direction: "top-to-bottom" },
      }}
      connections={{
        VIN: "net.V5_SYS", V3_3: "net.V3_3", V3_3B: "net.V3_3", GND1: "net.GND", GND2: "net.GND", GND3: "net.GND",
        USB_DP: "net.USB_DP", USB_DM: "net.USB_DM", PROGRAM: "net.PROGRAM",
        P23: "net.MCLK_SRC", P21: "net.BCLK_SRC", P20: "net.I2S_LRCLK", P7: "net.I2S_DATA",
        P18: "net.SDA", P19: "net.SCL", P11: "net.OLED_MOSI", P13: "net.OLED_SCK", P10: "net.OLED_CS", P8: "net.OLED_DC", P0: "net.OLED_RST",
        P22: "net.TRELLIS_INT", P14: "net.AMP_EN", P41: "net.HP_DET", P15: "net.CHG_FAST",
        P28: "net.N_PGOOD", P29: "net.N_ALRT", P38: "net.CC1_SENSE", P39: "net.CC2_SENSE",
        P2: "net.ENC1_A", P3: "net.ENC1_B", P4: "net.ENC1_SW", P5: "net.ENC2_A", P6: "net.ENC2_B", P9: "net.ENC2_SW",
        P24: "net.BTN1", P25: "net.BTN2", P26: "net.BTN3", P27: "net.BTN4",
      } as any} />
    <C name="C_MCU" c="10uF" fp="0805" a="net.V5_SYS" x={-10} y={3} sheet="MCU" />
    <C name="C_3V3" c="10uF" fp="0805" a="net.V3_3" x={-8.5} y={3} sheet="MCU" />
    <R name="R_MCK" r="33" a="net.MCLK_SRC" b="net.I2S_MCLK" x={-9} y={0} sheet="MCU" h />
    <R name="R_BCK" r="33" a="net.BCLK_SRC" b="net.I2S_BCLK" x={-9} y={-1.2} sheet="MCU" h />
    <R name="R_SDA" r="4.7k" a="net.V3_3" b="net.SDA" x={7} y={3} sheet="MCU" />
    <R name="R_SCL" r="4.7k" a="net.V3_3" b="net.SCL" x={8.5} y={3} sheet="MCU" />
    <R name="R_PG" r="10k" a="net.V3_3" b="net.N_PGOOD" x={10} y={3} sheet="MCU" />
    <R name="R_ALR" r="10k" a="net.V3_3" b="net.N_ALRT" x={11.5} y={3} sheet="MCU" />
    <Button name="SW_PGM" net="net.PROGRAM" x={9} y={-1} sheet="MCU" />

    {/* ---------- Trellis tiles, display, controls ---------- */}
    {(["L", "R"] as const).map((id, i) => (
      <TrellisEdge key={id} name={`J_TR${id}`} schSheetName="Controls" schWidth={1.38} schX={-8 + i * 6} schY={4}
        {...at(`J_TR${id}`)}
        schPinArrangement={{ leftSide: { pins: ["VIN", "GND", "SDA", "SCL", "INT"], direction: "top-to-bottom" } }}
        connections={{ VIN: "net.V5_SYS", GND: "net.GND", SDA: "net.SDA", SCL: "net.SCL", INT: "net.TRELLIS_INT" }} />
    ))}
    <C name="C_LED" c="100uF" fp="1210" a="net.V5_SYS" x={1.5} y={4} sheet="Controls" />
    <pinheader {...at("J_OLED")} name="J_OLED" pinCount={7} pitch="2.54mm" pinLabels={["VCC", "GND", "DIN", "CLK", "CS", "DC", "RST"]}
      schSheetName="Controls" schX={7} schY={4} schWidth={0.485} doNotPlace
      connections={{ VCC: "net.V5_SYS", GND: "net.GND", DIN: "net.OLED_MOSI", CLK: "net.OLED_SCK", CS: "net.OLED_CS", DC: "net.OLED_DC", RST: "net.OLED_RST" } as any} />
    <Encoder id={1} x={-8} y={-1} />
    <Encoder id={2} x={-1} y={-1} />
    {[1, 2, 3, 4].map((n) => (
      <Button key={n} name={`SW${n}`} net={`net.BTN${n}`} x={-8 + (n - 1) * 5.5} y={-5} sheet="Controls" />
    ))}
  </board>
)
