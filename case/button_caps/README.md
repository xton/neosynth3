# Captive button caps

A test panel and four captive caps that reach the board's recessed tact switches (SW1 to SW4) through a front panel.
Untested: nothing here has been printed yet.

| File | Print | Notes |
|---|---|---|
| `panel.stl` | 1 | Face down, no supports |
| `cap.stl` | 4 | Face down, no supports |
| `source/` | | Editable model, in Partdown, the text format of Claude's 3D Builds |

Assembly: lay the panel face down, drop the caps in from behind, fit the board over them and fix it with two
M2.5 screws from behind, through the board's holes beside SW1 and SW4.

## Measure first

- `gap`, from the board to the underside of the panel, is a guess (10 mm). The OLED and encoders decide it. Set it in
  `source/main.asm.txt`; the stems and sleeves follow. The STLs then need exporting again.
- The switch's button diameter, 0.25 mm travel and metal frame height are also guesses.
- The sleeves end 3 mm above the board and pass over the OLED header, so its solder joints must be shorter than that.
- The sleeves pass about 0.6 mm from the estimated encoder bodies. Test on a bare board first, then with them fitted.

## Why the sleeves

A 2 mm panel alone guides the caps too little: they tilt, and a press near the edge could jam. Each cap instead runs
in a 9 mm guide, with 0.3 mm clearance per side. Calculated worst-case tilt is 3.9 degrees, with 0.4 mm of drift at the
switch. The retaining lugs are only at the front and back, because the mounting posts leave no room beside SW1 and SW4.
