// Sealed cup for one Dayton DMA58-4, sized for the notch in the neosynth3 PCB.
// Prints floor-down in one piece with no supports: 45-degree gussets carry the front ring.
// Use 4+ perimeters so the walls are airtight. Seal the wire hole with hot glue.
outer_x  = 57;     // PCB notch is 58 wide
outer_y  = 66;     // PCB notch is 66.5 tall
depth    = 41;     // outside height, front face to floor
wall     = 2.4;
front    = 3;      // plate the driver bolts to
cutout_d = 50.6;   // basket is 50 (datasheet)
bolt_d   = 64.3;   // bolt circle (datasheet)
pilot_d  = 2.5;    // M3 self-tapping; use 4.0 for heat-set inserts
pilot_h  = 8;
wire_d   = 3;
r        = 4;
show     = "cup";  // "cup" or "air" (air = internal volume, for measuring)
$fn = 96;

ix = outer_x - 2*wall;  iy = outer_y - 2*wall;
gusset = norm([ix/2 - 2, iy/2 - 2]) - cutout_d/2 + 2;
top = depth - front;

module rr(x, y, h, r) linear_extrude(h) offset(r) square([x - 2*r, y - 2*r], center = true);

module air() {
  translate([0, 0, wall]) rr(ix, iy, top - gusset - wall, 2);
  hull() {
    translate([0, 0, top - gusset - 0.01]) rr(ix, iy, 0.01, 2);
    translate([0, 0, top - 0.01]) cylinder(d = cutout_d, h = 0.01);
  }
}

if (show == "air") air();
else difference() {
  rr(outer_x, outer_y, depth, r);
  air();
  translate([0, 0, top - 0.1]) cylinder(d = cutout_d, h = front + 1);
  for (a = [45:90:315]) rotate(a) translate([bolt_d/2, 0, depth - pilot_h]) cylinder(d = pilot_d, h = pilot_h + 1, $fn = 24);
  translate([outer_x/2 - 12, -outer_y/2 - 1, wall + 5]) rotate([-90, 0, 0]) cylinder(d = wire_d, h = wall + 2, $fn = 24);
}
