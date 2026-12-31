# Enclosure

A low keypad, with the controls and display tilted 25 degrees behind it and a speaker that fires straight up. The flat
battery lies under the circuit board. The case is one shell, and its whole bottom unscrews.
About 127 x 150 x 62 mm with feet. **Untested first version:** nothing has been printed, and several part sizes are guesses.
All figures here are calculated.

## Print

| File | Qty | Supports |
|---|---|---|
| `base.stl` (case) | 1 | Yes. Prints standing on its back, 150 mm tall. Use a brim |
| `cover.stl` (bottom) | 1 | No |
| `lid.stl` (battery lid) | 1 | Yes. Prints upside down on its ribs |
| `tower.stl` (speaker box) | 1 | Yes, under its stepped floor and the speaker's seat |
| `grille.stl` | 1 | No |
| `cap.stl` | 4 | No |
| `knob.stl` | 2 | No |

- Files are already turned for printing. **Do not turn the case:** other directions put the weak layer lines where a
  hand leans.
- Use 4 walls. Print the case and bottom at 60% infill, the lid at 100%, and the speaker box and grille at 40%.
- Use PETG, not PLA, which softens in a hot car. Use flame-rated (UL94 V-0) PETG for the case, bottom and lid. It slows a
  fire but will not contain a failed battery.

`source/` is the editable model in Partdown, the text format of Claude's 3D Builds.

## Measure first, most important first

1. **Battery:** where its leads come out, and its real size. The bay is for 93.5 x 60.5 x 9.7 mm.
2. **Headphone jack and power lever:** height and reach. The board only just passes the back wall on its way in.
3. **OLED module:** depth (7.4 mm), glass (60.5 x 37 mm), plug and picture position.
4. **Parts on the back of the Trellis tiles** (3 mm, `tile_room`). Less would lower the keys.
5. **Speaker:** frame thickness (3.5 mm), screw spacing and plug height.
6. **Encoders:** body and 15 mm shaft.
7. **Heat-set inserts and temperature sensor.** The insert holes are 3.6 mm.

## Hardware

- M2.5 self-tapping pan-head screws for plastic: 9 of 8 mm, 3 of 10 mm, 2 of 12 mm
- M2.5 x 6 machine screws, 5, and M2.5 x 4 heat-set inserts, 5, for the battery lid
- M3 x 16 self-tapping screws, 4, for the speaker and grille
- Stick-on rubber feet, 7. The three in the middle hold the bottom up under the battery, so do not leave them out
- Flame-rated (UL94 HF-1) soft foam: 0.5 mm under the battery, 1 mm over it, 4.5 mm under the plug
- A soft silicone thermal pad for the temperature sensor

The battery, fuse, sensor and XT30 pair are in the [main README](../../README.md#parts-to-add-by-hand).

## Assembly

1. Melt the five inserts into the bottom. Trim the solder joints under the circuit board to about 1 mm.
2. Turn the case upside down. Drop in the four caps, then the display. Nothing in the case holds the display, so fix its
   edges with tape or a little glue. Wire it flat, without a pin header.
3. Join the speaker's wires to the board first, with some slack, and seal the wire hole with glue. Lower the speaker box in
   about 2 mm to the left, slide it right onto the case's tongue, and fix it with the three 10 mm screws.
4. Bring the board in from below with its back edge about 10 degrees up, then slide it back and screw it down with four
   8 mm screws. One goes into the speaker box.
5. Fit the button pads and Trellis tiles, then the knobs.
6. Fit the battery and lid to the bottom, join the plug, and screw the bottom on: 12 mm screws in the two holes
   between the keys and the controls, 8 mm in the other five.

**Changing the battery:** unplug USB first. Remove the seven bottom screws and lower the bottom gently, because the leads
still join the halves. Undo the lid's five screws, then the plug.

## Wiring

- **Battery:** solder short 18 AWG leads to the board's `J_BAT` holes in place of the XT30 connector, which is too tall
  here. The battery gets the XT30 half with recessed contacts.
- **Soldering the battery's plug:** its leads are always live. Cut, solder and heat-shrink one at a time, with the other
  insulated.
- **Polarity:** the board has no reverse-battery protection. Check every battery with a meter before plugging it in.
- **Fuse:** 7 A, in the + lead on the board's side of the plug, under heat-shrink. Do not leave it out.
- **Temperature sensor:** remove `R_TS` from the board and connect the TDK sensor in its place. It sits in the hole in the
  lid, on the thermal pad, held by tape.
- **Trellis:** five wires per tile, from the fingers on the board's underside. Use 24 AWG or thicker for VIN and GND, which
  share up to about 2 A.

## Strength

Simulated in typical printed PETG, each with at least a 1.5 times margin:

| Load | Margin |
|---|---|
| 15 kg pressing on the buttons / by the left knob, 1 minute | 1.9 / 1.7 |
| 5 kg pressing below / above the display, 1 minute | 3.7 / 1.6 |
| 3 kg pushing the speaker box sideways / lifting by it | 7.6 / 6.9 |
| 10 kg from the panel onto the speaker box's groove | 2.0 |
| Battery pushing on the bottom / lid in a drop (103 N) | 3.2 / 2.0 |

- **Do not lean on the display's frame.** It is only meant for thumbs. Scaled up to a 15 kg lean, the margin
  would be about 1.2 below the display and 0.5 above it, where it would probably break.
- These are estimates for single parts. They leave out the screws, hard knocks, heat and poor prints. With weak layers,
  five of the nine margins would fall below 1.

## Known limits

- SW1 is close to the speaker box, and the USB-C plug sits beside the box's back corner. A wide plug may rub.
- There is no hole for the Teensy's program button.
- A full charge takes about 8 hours at 0.9 A, and 12 or more at the default USB limit. The charger's safety timer has not
  been checked against that.
- The sensor stops charging at about 5 and 45 °C. With part tolerances, the hot cutoff could be anywhere from 40 to 51 °C.
- The charger chip is rated for 4.5 A from the battery, and peak draw is estimated at 5 A. Firmware must limit LED
  brightness and volume.
- Have someone qualified check the battery wiring and this design before using or charging it.
