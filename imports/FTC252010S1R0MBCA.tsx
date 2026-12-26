import type { InductorProps } from "@tscircuit/props"

export const FTC252010S1R0MBCA = (props: Omit<InductorProps, "inductance">) => {
  return (
    <inductor
      inductance="1uH"
      supplierPartNumbers={{
  "jlcpcb": [
    "C5832356"
  ]
}}
      manufacturerPartNumber="FTC252010S1R0MBCA"
      footprint="smdpads2_p1.6502mm_pw0.95mm_ph2.1mm_cyw3.1002mm_cyh2.6mm"
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C5832356.obj?uuid=d38197eb1a90438e8c73df6d84d794a3",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C5832356.step?uuid=d38197eb1a90438e8c73df6d84d794a3",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: -0.0001142999999501626, y: 0.00004999999999999449, z: 0 },
      }}
      {...props}
    />
  )
}