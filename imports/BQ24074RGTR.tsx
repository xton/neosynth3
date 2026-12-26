import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["TS"],
  pin2: ["BAT1"],
  pin3: ["BAT2"],
  pin4: ["N_CE"],
  pin5: ["EN2"],
  pin6: ["EN1"],
  pin7: ["N_PGOOD"],
  pin8: ["VSS"],
  pin9: ["N_CHG"],
  pin10: ["OUT1"],
  pin11: ["OUT2"],
  pin12: ["ILIM"],
  pin13: ["IN"],
  pin14: ["TMR"],
  pin15: ["ITERM"],
  pin16: ["ISET"],
  pin17: ["EP"]
} as const

const pinAttributes = {
  pin8: {isPassive: true, requiresGround: true, mustBeConnected: true},
  pin1: {isInput: true},
  pin2: {isBidirectional: true, providesPower: true, requiresPower: true, shouldHaveDecouplingCapacitor: true},
  pin3: {isBidirectional: true, providesPower: true, requiresPower: true, shouldHaveDecouplingCapacitor: true},
  pin4: {isInput: true, mustBeConnected: true, canUseInternalPulldown: true},
  pin5: {isInput: true, mustBeConnected: true, canUseInternalPulldown: true},
  pin6: {isInput: true, mustBeConnected: true, canUseInternalPulldown: true},
  pin7: {isOutput: true, needsExternalPullup: true, canUseOpenDrain: true},
  pin9: {isOutput: true, needsExternalPullup: true, canUseOpenDrain: true},
  pin10: {isOutput: true, providesPower: true, shouldHaveDecouplingCapacitor: true},
  pin11: {isOutput: true, providesPower: true, shouldHaveDecouplingCapacitor: true},
  pin12: {isInput: true},
  pin13: {isInput: true, requiresPower: true, shouldHaveDecouplingCapacitor: true},
  pin14: {isInput: true},
  pin15: {isInput: true},
  pin16: {isBidirectional: true},
  pin17: {isPassive: true, requiresGround: true, mustBeConnected: true}
} satisfies NonNullable<ChipProps["pinAttributes"]>

const footprinterPinLabels = {
  ...pinLabels,
  "pin17": [...pinLabels["pin17"], "thermalpad"],
} as const

export const BQ24074RGTR = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={footprinterPinLabels}
      pinAttributes={pinAttributes}
      supplierPartNumbers={{
  "jlcpcb": [
    "C54313"
  ]
}}
      manufacturerPartNumber="BQ24074RGTR"
      footprint="qfn16_thermalpad1.7mmx1.7mm_pillpads_h4.05mm_pw0.28mm_pl0.85mm"
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C54313.obj?uuid=6e50ae26fe4f4c2a8ee6b5b5bc616dea",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C54313.step?uuid=6e50ae26fe4f4c2a8ee6b5b5bc616dea",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0, y: 0.000012699999999199463, z: 0 },
      }}
      {...props}
    />
  )
}