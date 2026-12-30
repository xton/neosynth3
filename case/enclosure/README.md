# Enclosure

A low keypad with the controls, display and speaker tilted 25 degrees behind it, and the battery under the raised end.
About 127 x 156 x 74 mm. **Untested first version:** nothing has been printed, and several part sizes are guesses.
All figures here are calculated.

## Print

| File | Qty |
|---|---|
| `base.stl` | 1 |
| `panel.stl` | 1 |
| `deck.stl` (key surround) | 1 |
| `tower.stl` | 1 |
| `speaker_cup.stl` (sealed) | 1 |
| `door.stl` (battery) | 1 |
| `cap.stl` | 4 |
| `knob.stl` | 2 |

Files are already turned for printing. The base is 156 mm long and needs one small patch of support. The speaker cup
prints on its left side and needs almost no support. Use PETG, not PLA, which softens in a hot car. A V-0 flame-rated filament is
better for the base and door.

`source/` is the editable model in Partdown, the text format of Claude's 3D Builds.

## Measure first, most important first

1. **The cell in its holder.** Keystone's drawing gives about 68.9 mm inside the 1042P, and a protected 35E is listed at
   about 69.8 mm. The model assumes 70.2 mm. Try the real cell before printing the door, and never force it.
2. **OLED module:** depth (7.4 mm), plug and picture position.
3. **Parts on the back of the Trellis tiles** (3 mm, `tile_room`). Less would lower the keys.
4. **Speaker:** frame thickness (3.5 mm), screw spacing and plug height.
5. **Encoders:** body and 15 mm shaft.

## Hardware

- M2.5 self-tapping screws for plastic: 2 of 16 mm (front of the tower), 2 of 12 mm, 8 of 8 mm, 1 of 6 mm, 2 of 5 mm
- M3 x 8 self-tapping, 2, for the ends of the battery door. **No longer:** the battery lead passes just above the tips
- M3 screws, 4, for the speaker, and 4 rubber feet
- Keystone 1042P (not the plain 1042), Littelfuse 0251007.MXL fuse, Semitec 103AT-2 sensor
- XT30U plug and socket on short 18 AWG leads

## Assembly order

Board and panel, speaker cup, tower, Trellis tiles and pads, key deck, then the battery door.

## Wiring

- **Battery:** solder short 18 AWG leads to the board's `J_BAT` holes in place of the XT30 connector, which is too tall
  here. Join them to the holder's leads with the loose XT30 pair.
- **Polarity:** the board has no reverse-battery protection, and the holder fits the door either way round. Match the
  holder's own + to the mark on the door, and check the XT30 with a meter before first connecting it.
- **Fuse:** 7 A, soldered into the + lead at the holder, under heat-shrink. The space is tight (about 21 x 6 x 16 mm), so
  try it dry. Do not leave it out. Solder the holder's leads with no cell fitted, before snapping it into the door.
- **Temperature sensor:** remove `R_TS` from the board and connect the 103AT-2 in its place. It sits in the seat above
  the cell. Its leads need extending.
- **Trellis:** five wires per tile, from the fingers on the board's underside. Use 24 AWG or thicker for VIN and GND, which
  share up to about 2 A.
- **Speaker cup:** seal the wire hole with glue.

## Known limits

- The tower's corner is scooped for 21 mm of finger room left of the left knob. The tightest spot is 11.6 mm, diagonally
  behind it. SW1 is still only 4.6 mm from the tower.
- The USB-C plug sits beside the case's back corner. One wider than about 12 mm may rub.
- There is only 2.7 mm of air behind the speaker's magnet, where it passes over the battery.
- The speaker points mostly upwards (65 degrees above level). This was chosen to match the controls.
- There is no hole for the Teensy's program button.
- The charger chip is rated for 4.5 A from the battery, and peak draw is estimated at 5 A. Firmware must limit LED
  brightness and volume.
- Have someone qualified check the battery wiring before using or charging it.
