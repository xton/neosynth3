# Neosynth3 PCB version 2: change list

January 1, 2027

Version 2 should protect against a backwards battery, lose the thin arm, and replace hand-soldered wires with plugs. Those changes remove the riskiest and fiddliest steps in assembling the case.

Version 1 has been ordered but not built or tested. Hold the version 2 order until version 1 has been powered up, because testing will add to this list.

## Battery and power

Reverse polarity protection matters most: today, one swapped wire could destroy the board.

| Change | Why | Priority |
| --- | --- | --- |
| Add reverse polarity protection at the battery input | Both halves of the battery plug are soldered by hand, so a swap is easy to make | Do first |
| Use a low battery connector, so the battery plugs straight into the board | The XT30 on the board is too tall, so version 1 needs soldered leads. With no leads on the board's side, the separate 7 A fuse and its clips may go, leaving the board's own fuse. Keep that fuse right beside the connector | Do first |
| Add a 2-pin plug for the battery's temperature sensor, and correct its range | Version 1 means removing a tiny resistor and soldering wires in its place. It also allows charging down to about 5 °C, but the battery's minimum is 10 °C | Do first |
| Raise the power limit | The charger chip is rated for 4.5 A from the battery, but peak draw is estimated at 5 A. Firmware has to hold it down | Worth doing |
| Charge faster | A full charge takes about 8 hours at 0.9 A, close to the charger's 9-hour safety timer. Check the battery's limit and the heat first | Worth doing |
| Add a power cutoff for the key tiles, used in sleep mode | The 32 key lights may draw 15 to 30 mA in total even when dark, which would limit sleep to days. With the tiles off, only the four buttons and the knobs could wake the synth. Measure version 1 first | Optional |

The usual one-transistor protection circuit may not be enough here. With USB plugged in, the charger's own voltage can switch the transistor on and connect a backwards battery anyway. The circuit must block that case too.

## Board shape and connectors

The two key tiles are bridged to each other, so the board only needs one connection to them and the thin arm can go.

| Change | Why | Priority |
| --- | --- | --- |
| Remove the thin arm | It is 58 mm long and 9.5 mm deep. The speaker amp, speaker plug and one screw hole also sit on it, and need a new place on the main board | Do first |
| Replace both sets of tile pads with one 5-pin plug | Version 1 needs five wires soldered to pads under the board, next to a large capacitor. All the key lights' current, up to about 2 A, goes through this plug | Do first |
| Give the display a flat plug | A pin header is too tall, so version 1 has the display wired by hand | Worth doing |
| Set the headphone jack and power switch further back | They stick out past the board's edge, so the board has to be tilted to get into the case | Worth doing |
| Move the USB-C port and the first button away from the speaker box | Both are tight against it, and a wide USB plug may rub | Worth doing |
| Choose the screw holes together with the case | The holes came first in version 1, so the case's pillars had to fit around them | Worth doing |

## Buttons and Teensy

The reset button (`SW_PGM`) can go, but keep two small test pads in its place. It is really the Teensy's program button, which is the way back in if bad firmware stops USB uploads from working.

| Change | Why | Priority |
| --- | --- | --- |
| Swap the reset button for two test pads | The button can't be reached in the closed case. The pads save space and still allow a rescue with the case open | Do first |
| Use taller control buttons | The current ones are 1.5 mm tall, so each needs a long printed cap to reach through the panel | Worth doing |
| Line up the Teensy's two USB holes | They are 0.22 mm off, and version 1 bridges the gap with thin wires. Every corrected position tried so far broke the routing, so fix this while the board is being rerouted anyway | Worth doing |
| Add labeled test points for the battery, 5 V, 3.3 V and ground | Makes the first power-up check quicker and safer | Worth doing |
| Change the encoder in the design to the PEC11R-4215F-S0024 | The design still names the version without clicks. Check that the footprint matches | Worth doing |
| Add a plug for a charge status LED mounted in the case, possibly RGB | The charge light is a tiny part on the board, seen only through a 2 mm hole in the case. One mounted in the case could go wherever it is easiest to see. RGB could also show a full or low battery. The charger must be able to light it alone, because the Teensy is off when the synth is switched off | Worth doing |

## Before starting

- **Make the layout changes together.** Small edits can break the automatic routing, so one big reroute is less work than several.
- **Update the case too.** Moving the arm, screw holes, buttons or ports changes it, and its strength tests need rerunning.
- **Keep the headphone jack's sleeve separate from ground.** Connecting them would break the headphone output.
- **Have someone qualified check the battery circuit** before ordering.

## Open questions

- [ ] Is there room on the main board for the speaker amp and its plug?
- [ ] Which low battery connector can carry 5 A or more, fits only one way round, and is in stock?
- [ ] Does the case need something in place of the arm's screw hole?
- [ ] What does testing version 1 turn up?
