import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["HP_R"],
  pin2: ["HP_VGND"],
  pin3: ["VDDA"],
  pin4: ["HP_L"],
  pin5: ["VAG"],
  pin6: ["LINEOUT_R"],
  pin7: ["LINEOUT_L"],
  pin8: ["LINEIN_R"],
  pin9: ["LINEIN_L"],
  pin10: ["MIC"],
  pin11: ["MIC_BIAS"],
  pin12: ["VDDIO"],
  pin13: ["SYS_MCLK"],
  pin14: ["I2S_LRCLK"],
  pin15: ["I2S_SCLK"],
  pin16: ["I2S_DOUT"],
  pin17: ["I2S_DIN"],
  pin18: ["CTRL_DATA"],
  pin19: ["CTRL_CLK"],
  pin20: ["VDDD"],
  pin21: ["EP"]
} as const

const pinAttributes = {
  pin3: {requiresPower: true}
} as const

const footprinterPinLabels = {
  ...pinLabels,
  "pin21": [...pinLabels["pin21"], "thermalpad"],
} as const

export const SGTL5000XNLA3R2 = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={footprinterPinLabels}
      pinAttributes={pinAttributes}
      supplierPartNumbers={{
  "jlcpcb": [
    "C2651833"
  ]
}}
      manufacturerPartNumber="SGTL5000XNLA3R2"
      footprint="qfn20_thermalpad1.65mmx0.8mm_p0.4mm_h3.67mm_pw0.2mm_pl0.66mm_pin1location(bottomside,left)"
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C2651833.obj?uuid=61b6ae921434449696dbd4fc3f995851",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C2651833.step?uuid=61b6ae921434449696dbd4fc3f995851",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0, y: 0, z: -0.02 },
      }}
      {...props}
    />
  )
}