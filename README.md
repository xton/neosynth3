# neosynth3

A battery-powered desktop synth board built around a Teensy 4.1 and an 8x4 NeoTrellis button grid.
Successor to [trellis-synth32](https://github.com/xton/trellis-synth32).

> **Status: untested prototype.** The layout passes its design checks, but no board has been built yet
> and the firmware has not been ported.

![PCB layout](docs/pcb/pcb.svg)

## Hardware

- Teensy 4.1, soldered to the back of the board
- Two Adafruit 3954 NeoTrellis tiles joined to the board edge
- One USB-C port for charging and Teensy data
- LiPo charging and power path (BQ24074), fuel gauge (MAX17048), two 5 V boosts (TPS61023)
- Mono speaker: MAX98357A amp and a Dayton DMA58-4 in a printed sealed cup
- Stereo headphones: SGTL5000
- 2.42" SPI OLED, two encoders, four buttons, slide power switch

## Layout of this repo

| Path | Contents |
|---|---|
| `index.circuit.tsx` | Main circuit and part placement |
| `src/` | Teensy and Trellis footprints, hand-drawn power copper |
| `imports/` | Parts imported from JLCPCB |
| `docs/schematic/` | Schematic sheets |
| `docs/pcb/` | Last known-good routed board, with Gerbers, BOM and placement files |
| `case/` | Speaker cup (OpenSCAD and STL) |

## Build

Needs [bun](https://bun.sh) and the tscircuit CLI (`npm i -g tscircuit`).

```sh
bun install
tsci build index.circuit.tsx
tsci check shorts dist/index/circuit.json
python3 docs/pcb/check_copper.py   # needs shapely
```

`check_copper.py` independently looks for shorts and breaks in the copper. It always reports two harmless
groups: button pads joined inside the switch, and the USB-C shell on ground.

The autorouter is very sensitive: small edits can turn a clean board into one with dozens of violations.
Rerun every check after any change.

## Fitting the Teensy

The Teensy mounts on the back of the board, with its underside facing the board. It cannot sit flush: it has small
parts and USB connector tabs underneath. Its USB data pads connect through two 0.8 mm holes in our board.

1. Solder a thin wire (about 0.5 mm) to each of the two USB data pads under the Teensy, next to its USB connector.
2. Fit the Teensy on header pins, which leave a gap, and thread the wires through the two holes.
3. Solder the headers, then the wires, and trim them. Make sure the wires touch nothing else.

The footprint was checked against [PJRC's dimension drawing and photo](https://www.pjrc.com/store/teensy41.html).
Everything matches except the two USB holes, which sit about 0.2 mm further from the board edge than the pads. The wires
absorb that. Correcting it in the source reroutes the board, and all 10 positions tried gave shorts or broken connections.

## Before ordering or powering up

- Upload the files in `docs/pcb/jlcpcb/`. `cpl.csv` has two hand corrections that a fresh tscircuit export loses:
  `J_HP` Y is 68.475 (not 69.100) and `LED_CHG` rotation is 180 (not 0).
- Check every part JLCPCB matches, and the pin 1 and polarity marks in its placement preview.
- Check XT30 polarity against the battery lead.
- Match the OLED wires by signal name.
- Close the A0 jumper on one Trellis tile. Never bridge SJ4 to VIN.
- Never connect the Teensy's own USB port while the synth is on.
- The headphone jack sleeve is not ground. Never connect it to ground.

## License

[MIT](LICENSE)
