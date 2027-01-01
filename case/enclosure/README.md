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
- M2.5 x 6 machine screws, 6, and M2.5 x 4 heat-set inserts, 6, for the battery lid
- M3 x 16 self-tapping screws, 4, for the speaker and grille
- Stick-on rubber feet, 10 x 1.5 mm, 7. The three in the middle hold the bottom up under the battery, so do not leave them out
- Silicone foam strip, UL94 V-0, 1/16 in thick, 1 in wide, sticky on one side, such as USA Industrials ZUSASSR-FDA-18.
  Cut three pieces 12 x 50 mm for over the battery, and three 6 x 14 mm to stack under the plug. Do not swap in
  ordinary foam or weatherstrip, which burns
- Thermal pad, 2 mm, such as t-Global TG-A3500F-100-100-2.0 (UL94 V-0). Cut a 6 mm disc for the temperature sensor

The battery, fuse, sensor and XT30 pair are in the [main README](../../README.md#parts-to-add-by-hand).

## Assembly

Wire everything and test it on the bench first (see [Wiring](#wiring)). Load the firmware then too, because the Teensy's
button cannot be reached once the case is shut.

1. Melt the six inserts into the bottom. Stick the three long foam pieces inside the lid, running front to back.
   Measured from the inside wall at the speaker end, they start at 2.5, 25.5 and 66 mm. Do not put one at the plug end,
   because that overloads the lid in a drop. Stack the three short pieces on the floor under the plug.
   Trim the solder joints under the circuit board to about 1 mm.
2. Solder the speaker's cable on, thread it out through the speaker box's wire hole and seal the hole with glue.
   Fix the speaker and grille with the four M3 screws. Lower the box in about 2 mm to the left, with the cable inside the
   case. Slide it right onto the case's tongue, and fix it with the three 10 mm screws.
3. Turn the case upside down on a towel. Drop in the four caps, then the display. Nothing in the case holds the display,
   so fix its edges with tape or a little glue. Wire it flat, without a pin header.
4. Plug in the speaker. Bring the board in from below with its back edge about 10 degrees up, then slide it
   back and screw it down with four 8 mm screws. One goes into the speaker box.
5. Fit the button pads and the bridged pair of Trellis tiles, then the knobs. Lift the pair with both hands, because its joint is weak.
6. Check the wiring as below. Then, in this order: lay the battery in the bottom, join the plug, fit the lid (the plug is
   under it), and press the fuse into its two clips.
7. Tape the board's two battery leads flat to its underside, running right from `J_BAT` behind the support pillar. Fold
   the slack over the fuse, clear of both pillars and all screw holes.
8. Hold the bottom like an open book, hinged along the right side, and close it slowly. Nothing should feel springy. If it
   does, open it and look for a trapped wire. Then screw it on: 12 mm screws in the two holes between the keys and the
   controls, 8 mm in the other five.

**Changing the battery:** unplug USB first. Remove the seven bottom screws and open the bottom gently like a book, hinged
along the right side, because the leads still join the halves. Undo the lid's six screws, then the plug.

## Wiring

- **Battery:** solder 18 AWG leads, 90 mm long including the fuse, to the board's `J_BAT` holes in place of the XT30
  connector, which is too tall here. The battery gets the XT30 half with recessed contacts.
- **Soldering the battery's plug:** its leads are always live. Cut, solder and heat-shrink one at a time, with the other
  insulated.
- **Polarity:** the board has no reverse-battery protection, and you solder both halves of the plug. With a meter, check
  that + on the board's half leads to `J_BAT` +, and check + and - on every battery before plugging it in.
- **First power-up:** use a bench supply at 3.8 V, limited to 0.5 A, in place of the battery, with USB unplugged. Connect the battery only once
  the board works.
- **Fuse:** 7 A, in the + lead right beside the plug, on the board's side, under heat-shrink. Keep it and its joints within
  16 mm to fit the clips. Do not leave it out.
- **Temperature sensor:** remove `R_TS` from the board and connect the TDK sensor in its place. It sits in the hole in the
  lid, on the thermal pad, held by tape. It also joins the two halves, so give its wires the same 90 mm.
- **Trellis, tile to tile:** lay the tiles face down with their edges touching and the logos the same way up. Solder across
  all five pads at the seam. Close the A0 jumper on one tile only, and never bridge SJ4 to VIN. Check each joint with a
  meter.
- **Trellis, tiles to board:** five 50 mm wires from the board's right-hand fingers (seen from the key side) to the right
  tile, matching names. The left-hand fingers stay empty. Use 24 AWG or thicker, because VIN and GND feed both tiles, up
  to about 2 A.

## Strength

Simulated in typical printed PETG, each with at least a 1.5 times margin:

| Load | Margin |
|---|---|
| 15 kg pressing on the buttons / by the left knob, 1 minute | 1.9 / 1.7 |
| 5 kg pressing below / above the display, 1 minute | 3.8 / 1.6 |
| 3 kg pushing the speaker box sideways / lifting by it | 7.7 / 7.1 |
| 10 kg from the panel onto the speaker box's groove | 2.0 |
| Battery hitting the bottom / lid in a drop at 250 g | 3.6 / 2.4 |
| The same, with the battery resting on its three foam strips | 1.6 |
| The same, sideways: weakest wall of the bottom / lid | 1.7 / 1.9 |

250 g is about a 0.75 m fall that stops in 3 mm. A harder floor or a higher fall can be worse.

- **Do not lean on the display's frame.** It is only meant for thumbs. Scaled up to a 15 kg lean, the margin
  would be about 1.3 below the display and 0.5 above it, where it would probably break.
- These are estimates for single parts. They leave out the screws, hard knocks, heat and poor prints. With weak layers,
  most of the margins would fall below 1.

## Using it safely

- **Charge only between 10 and 40 °C.** The battery's maker allows 10 to 45 °C, but the charger's own cutoff is nearer
  5 °C. Let a cold synth warm up indoors first.
- **After a hard drop,** stop using and charging it. Open it, and replace a dented, swollen or punctured battery.
- Switch it off before putting it in a bag.

## Known limits

- SW1 is close to the speaker box, and the USB-C plug sits beside the box's back corner. A wide plug may rub.
- There is no hole for the Teensy's program button.
- A full charge takes about 8 hours at 0.9 A, and 12 or more at the default USB limit. The charger's safety timer (about
  9 hours) may stop a slow charge early. Unplug and replug to carry on.
- The sensor stops charging at about 5 and 45 °C. With part tolerances, the hot cutoff could be anywhere from 40 to 51 °C.
  One resistor cannot correct the cold end, so it needs a circuit change.
- The charger chip is rated for 4.5 A from the battery, and peak draw is estimated at 5 A. Firmware must limit LED
  brightness and volume.
- Have someone qualified check the battery wiring and this design before using or charging it.
