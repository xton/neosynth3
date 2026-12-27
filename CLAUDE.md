# neosynth3

A PCB for a battery-powered Teensy 4.1 synth, written in tscircuit (TSX). `README.md` covers the hardware, build and
assembly. Read `docs/design-notes.md` before changing the design or writing firmware: it has the reasons, the
rejected options and the Teensy pin map.

## Changing the board

- The autorouter is chaotic. Any edit that affects the PCB, even 0.003 mm of edge clearance, can turn a clean board into one with
  dozens of violations. After every such change, run all the checks in the README's Build section.
- `tsci` checks miss real faults: broken connections, overlapping pours and power traces that are too thin. A clean
  `tsci build` is not enough, so always run `docs/pcb/check_copper.py` too. It does not check trace width.
- When routing breaks, sweep a parameter (such as `minBoardEdgeClearance`) and keep a clean result, rather than
  hand-fixing traces. Routing USB in its own first phase made things worse.
- `docs/pcb/` holds the last known-good routed board. Replace it only with one that passes every check.

## Fabrication files

- `docs/pcb/jlcpcb/` is what was ordered. Do not overwrite it with a fresh export: `cpl.csv` has hand corrections,
  listed in the README. After a layout change, export again and recheck those parts in JLCPCB's placement preview.
- tscircuit picks JLCPCB parts for generic elements and can be badly wrong (it chose a 100 mA fuse for the 5 A one).
  Check each pick, and set `supplierPartNumbers` on parts that matter.
- Check stock before choosing any part, including the hand-soldered ones that JLCPCB does not supply.

## Easy to get wrong

- USB data goes to the Teensy's underside *device* pads, not the 5-pin USB *host* header, which is also marked D+/D-.
- `HP_VGND` (the headphone jack sleeve) must never connect to `GND`.
- The Teensy's 0.22 mm USB hole offset is known and deliberate. See the design notes before trying to fix it.
