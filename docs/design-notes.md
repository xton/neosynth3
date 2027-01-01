# Design notes

Why the board is the way it is, and what is left to do. Nothing here has been tested on hardware yet. Figures marked
"calculated" come from datasheets, not measurements.

## Goals

- Compact, durable and reasonably loud, in a 3D-printed case.
- An 8x4 grid from two NeoTrellis tiles, laid out to solder straight to the board edge but wired in the current case, with the board as wide as the grid.
- One exposed USB-C port for both charging and Teensy data.
- Surface-mount parts assembled by JLCPCB on one side only; large and through-hole parts soldered by hand.

## Speaker

One mono 2" driver in its own sealed, printed box (`case/enclosure/tower.stl` and `grille.stl`). It fires straight up, to
share the sound around a table. The box holds about 81 cc of air, against about 73 cc in the first tower, so it
should lose no bass.

| Option | Low end (calculated) | Why not |
|---|---|---|
| **One Dayton DMA58 (chosen)** | about 280 Hz | |
| Two DMA58s, stereo | about 280 Hz | Needs a taller case, for little stereo width at this spacing |
| Two small enclosed speakers plus a 2.5" woofer | about 120 Hz | Third amp, a 0.3 litre sealed chamber and a case over 50 mm thick |

- Headphones are still stereo. The speaker amp mixes left and right.
- Earlier notes said 255 Hz, which forgot the space the speaker itself takes up.
- A separate box means a leak only costs a reprint of the box, not the case.
- The first builds use the 8 ohm DMA58-8. The 4 ohm DMA58-4 has the same frame, screw holes and depth, so it is a
  straight swap later. The 8 ohm version is about 4 dB quieter on this board.

## Power

- **Battery:** a protected Jauch LP906090JH flat LiPo, 6,000 mAh and rated for 6 A. Peak draw is estimated at 5 A with
  bright LEDs and loud audio. It replaced a Samsung 35E 18650, whose holder made the case taller and may not have fitted
  a protected cell.
- **Plug:** an XT30 pair on short leads, so a new battery needs no soldering in the case.
- **No reverse-battery protection.** A battery wired backwards could destroy the board. This is the first thing to
  improve in a second version.
- **Battery leads** have a 7 A fuse on the board's side of the plug, because the board's 5 A fuse does not protect the
  wiring before it. The pack's own circuit protects the short leads on the battery's side.
- **Battery temperature:** a TDK B57164K0103J000 thermistor on the battery replaces the fixed `R_TS`, which left the
  charger unable to tell if it was too hot or cold. Charging should stop at about 5 and 45 °C, but the battery's
  maker allows only 10 to 45 °C. Correcting the cold end needs a circuit change in the next version.
- **Charging:** about 0.9 A at most, so a full charge takes about 8 hours. Input current starts at a 500 mA USB limit, and firmware can raise it to about 1.3 A.
- **On/off:** the slide switch enables both 5 V boosts. One feeds the Teensy, Trellis and OLED, the other the speaker amp.
- **Power copper** is drawn by hand in `src/PowerCopper.tsx`, because the autorouter narrowed the battery path to
  0.12 mm and the design checks did not notice.

## Teensy and USB

- USB data reaches the Teensy through the device pads on its underside, so its own USB port stays hidden in the case.
- Keep the Teensy's VUSB-VIN link intact. We expect it needs that link to detect USB. The cost is that its own USB port must
  never be plugged in while the synth is on.
- The two USB holes are 0.22 mm further inboard than the pads (28.48 mm from the Teensy's centre, not 28.70). Ten corrected
  positions all rerouted into shorts or breaks, so the offset stays and thin wires bridge it.

## Case

`case/enclosure/` holds the case. The main choices:

- The Trellis tiles sit lower than the board and connect by wires, so the keys are as low as possible. They are bridged to
  each other, so only the right one is wired to the board. The board's left-hand fingers are unused.
- The board, controls and display tilt 25 degrees. This shows the buttons over the knobs and makes room for the battery.
- The speaker box is a plain upright box that fills the space beside the controls, scooped to clear the left knob. It is
  only as high as its air volume needs.
- The case is one shell with a removable bottom, so few seams show, and the bottom gives access to both the parts and the
  battery.
- The speaker box helps hold up the control panel, through a tongue and groove and a hook at the back. Keep these if you
  reshape either part: without them a hand on the panel broke the case in simulation.
- The battery's bay is built for a 250 g hit from the battery in most directions. An earlier version with 1.5 mm walls
  broke sideways in simulation.
- The case prints on its back, so its layers run across the panel. Printed on its side, it was much weaker.
- An XTAR MC1 was considered as the battery holder and rejected: it only charges, and would not protect the board.

## Controls and display

- The encoders and buttons sit below the OLED, which leaves room beside it for the speaker.
- SW1 to SW4 are only 1.5 mm tall, so captive printed caps reach them through the panel. Long sleeves keep the caps
  straight without tight tolerances. See `case/button_caps/README.md`.
- The OLED uses SPI. Its 128x64 resolution matches the old synth, so menu layouts should carry over with a new driver.
- `imports/` has the PEC11R-4015F encoder, which has no detents. Buy the detented PEC11R-4215F-S0024 instead.

## Pin map for firmware

`index.circuit.tsx` is the source of truth. The old synth ran on a NeoTrellis M4 (SAMD51), so its firmware needs porting.

| Function | Teensy pins |
|---|---|
| I2S audio (amp and headphone codec share it) | MCLK 23, BCLK 21, LRCLK 20, data 7 |
| I2C (Trellis tiles, SGTL5000, MAX17048) | SDA 18, SCL 19 |
| Trellis interrupt (both tiles) | 22 |
| OLED (SPI) | MOSI 11, SCK 13, CS 10, DC 8, RST 0 |
| Encoder 1 | A 2, B 3, switch 4 |
| Encoder 2 | A 5, B 6, switch 9 |
| Buttons 1 to 4 | 24, 25, 26, 27 |
| Speaker amp enable | 14 (low = muted) |
| Headphone detect | 41 (3.3 V with no plug, 1.65 V or less with one) |
| Fast charge | 15 (high raises the input limit) |
| Charger power good, fuel gauge alert | 28, 29 (both active low) |
| USB-C current sense (CC1, CC2) | 38, 39 (analog) |

Things the firmware must do:

- Enable pull-ups for the encoders and buttons. They switch to ground and the board has no pull-ups for them.
- Limit LED brightness. All 32 LEDs at full white could draw nearly 2 A.
- Keep the total battery draw under 4.5 A, the charger chip's rating. The battery's own cutoff can trip from 5 A.
- Limit headphone volume, and start quiet.
- Mute the speaker when headphones are plugged in.
- Turn on fast charge only when the CC voltages show that the source can supply it.

Sleep mode (planned, needs no board change):

- After a timeout, dim the lights. A little later, turn off the key lights and OLED, mute the amp (pin 14 low), shut down
  the SGTL5000 over I2C and put the Teensy to sleep.
- Wake on any key, button or knob press. The tiles signal key presses on pin 22, so turn on their keypad interrupt and the
  Teensy's pull-up on that pin. Ignore the press that wakes it, so it does not also play a note.
- Stay awake while a loop is playing or USB is connected. Sleeping would probably drop the USB connection.
- Expect very roughly 3 to 7 days asleep on a full charge. This is a guess from typical part figures. Most of the drain is
  the key lights, which draw a little even when dark. Measure it on a real board. The slide switch is still the way to
  store the synth.

## What is left

1. Check the assembled boards before connecting a battery.
2. Port the firmware.
3. Measure the real parts listed in `case/enclosure/README.md`, correct the case and print it.
4. Plan version 2 of the board. The changes so far are in `pcb-v2.md`.
