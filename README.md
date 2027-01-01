# neosynth3

A battery-powered desktop synth board built around a Teensy 4.1 and an 8x4 NeoTrellis button grid.
Successor to [trellis-synth32](https://github.com/xton/trellis-synth32).

> **Status: untested prototype.** The first boards have been ordered, but none has been built or tested yet
> and the firmware has not been ported.

![PCB layout](docs/pcb/pcb.svg)

## Hardware

- Teensy 4.1, soldered to the back of the board
- Two Adafruit 3954 NeoTrellis tiles, soldered to each other and wired to the board
- One USB-C port for charging and Teensy data
- Li-ion charging and power path (BQ24074), fuel gauge (MAX17048), two 5 V boosts (TPS61023)
- Mono speaker: MAX98357A amp and a 2" Dayton DMA58 in a printed sealed box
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
| `docs/design-notes.md` | Design decisions, Teensy pin map and what is left to do |
| `docs/pcb-v2.md` | Changes to make in version 2 of the board |
| `case/enclosure/` | [Complete case](case/enclosure/README.md), including its own speaker box and button caps |
| `case/` | Earlier standalone speaker cup and [button cap test panel](case/button_caps/README.md) |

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

## Parts to add by hand

JLCPCB assembles the surface-mount parts. For each synth you also need:

| Part | Qty | Notes |
|---|---|---|
| Teensy 4.1 | 1 | Plus header pins and two short thin wires |
| Adafruit 3954 NeoTrellis tile | 2 | Plus a 4x4 silicone button pad for each |
| Bourns PEC11R-4215F-S0024 encoder | 2 | With detents. The PEC11R-4015F in `imports/` has none |
| Knob, 6 mm D-shaft | 2 | 18 mm wide or less, such as Davies 1231-M |
| Waveshare 2.42" OLED module | 1 | SSD1309, SPI |
| Dayton DMA58-8 speaker | 1 | Or the louder 4 ohm DMA58-4, which fits the same box |
| JST-PH 2-pin cable | 1 | For the speaker, such as Adafruit 261 |
| Jauch LP906090JH battery | 1 | Flat 6,000 mAh LiPo with a protection circuit. Rated for 6 A |
| Littelfuse 0251007.MXL fuse | 1 | 7 A, in the battery's + lead, on the board's side of the plug |
| TDK B57164K0103J000 thermistor | 1 | 10k, 5%. On the battery, replacing `R_TS`. The J matters: K is the 10% version |
| XT30U connector pair | 1 | On short leads, so the battery unplugs. The case has no room for an XT30PW-M30 on the board |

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
- Check XT30 polarity against the battery lead with a meter, every time you fit a new battery. The board has no
  reverse-battery protection, so a backwards battery could destroy it.
- Match the OLED wires by signal name.
- Close the A0 jumper on one Trellis tile. Never bridge SJ4 to VIN.
- Never connect the Teensy's own USB port while the synth is on.
- The headphone jack sleeve is not ground. Never connect it to ground.

## License

[MIT](LICENSE)
