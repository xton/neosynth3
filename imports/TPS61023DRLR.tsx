import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["FB"],
  pin2: ["EN"],
  pin3: ["VIN"],
  pin4: ["GND"],
  pin5: ["SW"],
  pin6: ["VOUT"]
} as const

const pinAttributes = {
  pin3: {isInput: true, requiresPower: true, mustBeConnected: true},
  pin4: {isPassive: true, requiresGround: true, mustBeConnected: true},
  pin5: {isBidirectional: true},
  pin2: {isInput: true},
  pin1: {isInput: true},
  pin6: {isOutput: true, providesPower: true}
} satisfies NonNullable<ChipProps["pinAttributes"]>

export const TPS61023DRLR = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      pinAttributes={pinAttributes}
      supplierPartNumbers={{
  "jlcpcb": [
    "C919459"
  ]
}}
      manufacturerPartNumber="TPS61023DRLR"
      footprint="sot563_pw0.3mm_pl0.6mm_pin1location(rightside,bottom)"
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C919459.obj?uuid=ec2270bac0544bf5afe06b24e8356512",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C919459.step?uuid=ec2270bac0544bf5afe06b24e8356512",
        pcbRotationOffset: 180,
        modelOriginPosition: { x: -0.00005079999999679785, y: 0.029921200000003978, z: 0 },
      }}
      {...props}
    />
  )
}